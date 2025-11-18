import React from 'react';
import gptCheck from "@/assets/interview/icons/check_gpt.svg"
import Image from 'next/image';
interface HelpResponsiblyModalProps {
  onCancel: () => void;
  onOpenAssistant: () => void;
}

const HelpResponsiblyModal: React.FC<HelpResponsiblyModalProps> = ({
  onCancel,
  onOpenAssistant
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div
        className="bg-white rounded-xl shadow-lg p-6"
        style={{
          width: '407px',
          height: '314px',
          boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">!</span>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">Using Help Responsibly</h2>
        </div>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm mb-6">
          You can ask <span className="text-blue-500 font-medium">support questions</span> to assist your thinking.
        </p>

        {/* Checklist */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <Image src={gptCheck} height={24} width={24} alt='check' />
            <span className="text-gray-700 text-sm">Ask for explanations of technical terms</span>
          </div>

          <div className="flex items-center gap-3">
            <Image src={gptCheck} height={24} width={24} alt='check' />
            <span className="text-gray-700 text-sm">Get quick context on concepts</span>
          </div>

          <div className="flex items-center gap-3">
            <Image src={gptCheck} height={24} width={24} alt='check' />
            <span className="text-gray-700 text-sm">Understand question requirements</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onOpenAssistant}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Open Assistant
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpResponsiblyModal;