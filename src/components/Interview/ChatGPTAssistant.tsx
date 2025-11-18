import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import Image from 'next/image';
import gptImage from "@/assets/interview/icons/gpt.svg"
import { chatWithGpt } from '@/services/interview';

// Simple markdown renderer component
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const renderMarkdown = (text: string) => {
        // Split by lines to handle different markdown elements
        const lines = text.split('\n');
        const elements: JSX.Element[] = [];
        let currentList: string[] = [];
        let listType: 'ul' | 'ol' | null = null;
        
        const flushList = () => {
            if (currentList.length > 0) {
                const ListTag = listType === 'ol' ? 'ol' : 'ul';
                elements.push(
                    <ListTag key={elements.length} className={`${listType === 'ol' ? 'list-decimal' : 'list-disc'} list-inside mb-2 space-y-1`}>
                        {currentList.map((item, idx) => (
                            <li key={idx} dangerouslySetInnerHTML={{ __html: processInlineMarkdown(item) }} />
                        ))}
                    </ListTag>
                );
                currentList = [];
                listType = null;
            }
        };
        
        const processInlineMarkdown = (text: string) => {
            return text
                // Bold
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                // Italic
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                // Inline code
                .replace(/`(.*?)`/g, '<code class="bg-gray-200 px-1 py-0.5 rounded text-xs font-mono">$1</code>')
                // Links
                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>');
        };
        
        lines.forEach((line, index) => {
            const trimmedLine = line.trim();
            
            // Empty line
            if (!trimmedLine) {
                flushList();
                if (elements.length > 0) {
                    elements.push(<br key={`br-${elements.length}`} />);
                }
                return;
            }
            
            // Headers
            if (trimmedLine.startsWith('### ')) {
                flushList();
                elements.push(
                    <h3 key={elements.length} className="text-base font-semibold mb-2 mt-3">
                        {trimmedLine.substring(4)}
                    </h3>
                );
            } else if (trimmedLine.startsWith('## ')) {
                flushList();
                elements.push(
                    <h2 key={elements.length} className="text-lg font-semibold mb-2 mt-3">
                        {trimmedLine.substring(3)}
                    </h2>
                );
            } else if (trimmedLine.startsWith('# ')) {
                flushList();
                elements.push(
                    <h1 key={elements.length} className="text-xl font-bold mb-2 mt-3">
                        {trimmedLine.substring(2)}
                    </h1>
                );
            }
            // Code blocks
            else if (trimmedLine.startsWith('```')) {
                flushList();
                // For simplicity, treat as regular text with code styling
                elements.push(
                    <div key={elements.length} className="bg-gray-100 p-2 rounded text-xs font-mono mb-2 overflow-x-auto">
                        {trimmedLine.substring(3)}
                    </div>
                );
            }
            // Unordered list
            else if (trimmedLine.match(/^[\-\*\+]\s/)) {
                if (listType !== 'ul') {
                    flushList();
                    listType = 'ul';
                }
                currentList.push(trimmedLine.substring(2));
            }
            // Ordered list
            else if (trimmedLine.match(/^\d+\.\s/)) {
                if (listType !== 'ol') {
                    flushList();
                    listType = 'ol';
                }
                currentList.push(trimmedLine.replace(/^\d+\.\s/, ''));
            }
            // Regular paragraph
            else {
                flushList();
                elements.push(
                    <p key={elements.length} className="mb-2" dangerouslySetInnerHTML={{ 
                        __html: processInlineMarkdown(trimmedLine) 
                    }} />
                );
            }
        });
        
        // Flush any remaining list
        flushList();
        
        return elements;
    };
    
    return <div className="prose prose-sm max-w-none">{renderMarkdown(content)}</div>;
};
interface Message {
    id: number;
    text: string;
    sender: 'user' | 'assistant';
}

interface ChatGPTAssistantProps {
    onClose: () => void;
    messages: Message[];
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    token: string;
    questions: string
}

const ChatGPTAssistant: React.FC<ChatGPTAssistantProps> = ({ onClose, messages, setMessages, token, questions }) => {
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSendMessage = async () => {
        if (inputValue.trim()) {
            // Add user message immediately
            const userMessage: Message = {
                id: Date.now(),
                text: inputValue,
                sender: 'user'
            };
            
            const updatedMessages = [...messages, userMessage];
            setMessages(updatedMessages);
            setInputValue('');
            setIsTyping(true);

            // Make API call
            const response = await chatWithGpt(token, questions, inputValue)
            // console.log("reply", response)

            setIsTyping(false);
            if (response && response.response) {
                const assistantMessage: Message = {
                    id: Date.now() + 1, // Ensure unique ID
                    text: response.response,
                    sender: 'assistant'
                }
                setMessages([...updatedMessages, assistantMessage]);
            }
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <div
            className="bg-white rounded-lg flex flex-col h-full"
            style={{
                width: '363px',
                boxShadow: '0px 4px 4px 0px #00000040'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">ChatGPT Assistant</h2>
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Helper text */}
            <div className="px-4 py-3 bg-blue-50 border-b border-gray-200">
                <p className="text-sm text-blue-600">
                    Ask for concept explanations, definitions, or help understanding the question.
                </p>
            </div>

            {/* Messages area */}
            <div className="flex-1 p-4 overflow-y-auto">
                {messages.length === 0 ? (
                    // Empty state with logo placeholder
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                            {/* Logo placeholder - you can replace this with your actual logo */}
                            <div className="flex items-center justify-center">
                                <Image src={gptImage} alt='openai logo' width={50} height={50} />
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm">
                            Ask me anything to help with your interview!
                        </p>
                    </div>
                ) : (
                    // Messages
                    <div className="space-y-3">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${message.sender === 'user'
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-gray-100 text-gray-900'
                                        }`}
                                >
                                    {message.sender === 'assistant' ? (
                                        <MarkdownRenderer content={message.text} />
                                    ) : (
                                        message.text
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 text-gray-900 max-w-xs px-3 py-2 rounded-lg text-sm">
                                    <div className="flex items-center space-x-1">
                                        <div className="flex space-x-1">
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Input area */}
            <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Type your question (e.g., what is an d..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                        onClick={handleSendMessage}
                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                        disabled={!inputValue.trim() || isTyping}
                    >
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatGPTAssistant;