import { useState } from 'react';
import { X, FileText, HelpCircle, User } from 'lucide-react';
import Button from '@/components/Button/Button';
import { useRouter } from 'next/navigation';
interface FetchSkillsProps {
    jobDescription: string | null;
    setJobDescription: React.Dispatch<React.SetStateAction<string | null>>;
    handleContinue: () => void
}
export default function FetchSkills({ jobDescription, setJobDescription, handleContinue }: FetchSkillsProps) {
    const [showSuggestion, setShowSuggestion] = useState(true);
    const router = useRouter()
    
    return (
        <div className="h-[800px] font-inter bg-gray-50">
            <div className="px-3 py-3">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <X className="w-5 h-5 text-gray-400 cursor-pointer" onClick={() => {
                            router.push("/dashboard")
                        }} />
                        <h1 className="text-[20px] md:text-[28px] font-semibold text-gray-900">Create Hiring Group</h1>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-7">
                        <div className="mb-8">
                            <h2 className="text-[18px] md:text-[20px] font-bold text-gray-900 mb-4">Job description</h2>

                            {showSuggestion && (
                                <div className="bg-blue-50 border border-blue-200 rounded-md p-2 md:p-4 mb-4 flex items-start gap-3">
                                    <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <FileText className="text-white" size={12} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-blue-700 font-medium">
                                            {/* Paste the job description to auto-fetch relevant skills for this role. */}
                                            Paste job description to fetch relevant skills.
                                        </p>
                                    </div>
                                </div>
                            )}
                            <textarea
                                value={jobDescription || ""}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste job description here..."
                                className="w-full h-64 p-2 md:p-4 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 text-sm leading-relaxed shadow-[2px_2px_0px_0px_rgba(27,105,248,0.1)]"
                            />

                            <p className="text-sm text-gray-500 mt-3">
                                This helps us identify key skills and configure your interview setup.
                            </p>
                        </div>
                        <div className='flex justify-center items-center w-full'>
                            <div className="relative inline-block group w-full">
                                <Button
                                    variant="cubic"
                                    onClick={handleContinue}
                                    className="relative z-10 peer active:translate-x-1 active:translate-y-1 overflow-visible border-slate-800 text-sm font-medium leading-tight bg-white border text-slate-800 w-full 
                                    h-9 transition-transform duration-20
                                    "
                                >
                                    <span className="absolute inset-0 overflow-hidden">
                                        <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-full"></span>
                                    </span>
                                    <span className="relative z-10">Continue</span>
                                </Button>
                                <div
                                    className="absolute top-1 left-1 h-9 w-full bg-black border border-slate-800 rounded-lg transition-all duration-150 group-hover:top-1.5 group-hover:left-1.5"
                                    id="shadow-button"
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}