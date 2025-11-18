import { useEffect, useState } from 'react';
import { ChevronDown, X, Plus, Users } from 'lucide-react';
import Button from '@/components/Button/Button';
import lock from "@/assets/dashboard/icons/lock.svg"
import Image from 'next/image';
import { CustomSpinner } from '@/svg';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/use-toast';
interface HiringGroupData {
    groupName: string;
    skills: string[];
    jobDescription: string;
}

interface Props {
    groupName: string | null;
    setGroupName: React.Dispatch<React.SetStateAction<string | null>>;
    skills: string[] | null;
    setSkills: React.Dispatch<React.SetStateAction<string[] | null>>;
    jobDescription: string | null;
    setJobDescription: React.Dispatch<React.SetStateAction<string | null>>;
    handleCreateHiringGroup: () => void
}
const SkillsPage: React.FC<Props> = ({ groupName, setGroupName, skills, setSkills, jobDescription, setJobDescription, handleCreateHiringGroup }) => {
    const [showFullDescription, setShowFullDescription] = useState<boolean>(false);
    const [jobDescriptionShort, setJobDescriptionShort] = useState<string>("")
    const [loading, setLoading] = useState(false)
    const [newSkill, setNewSkill] = useState<string>('');
    const router = useRouter()


    const removeSkill = (indexToRemove: number): void => {
        if (skills) setSkills(skills.filter((_, index) => index !== indexToRemove));
    };

    const addSkill = (): void => {
        if (skills && newSkill.trim()) {
            const newSkillLower = newSkill.trim().toLowerCase();
            const exists = skills.some(skill => skill.toLowerCase() === newSkillLower);
            if (exists) {
                toast({
                    title: "Skill already exists!",
                    duration: 5000,
                    variant: "destructive"
                });
                return;
            }
            setSkills([...skills, newSkill.trim()]);
            setNewSkill('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Enter') {
            addSkill();
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setNewSkill(e.target.value);
    };

    const handleGroupNameChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setGroupName(e.target.value);
    };

    useEffect(() => {
        if (jobDescription) {
            setJobDescriptionShort(jobDescription.slice(0, 256) + "...")
        }
    }, [jobDescription])
    return (
        <div className="max-w-2xl h-[800px] font-inter mx-auto p-6 bg-gray-50">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
                <X className="w-5 h-5 text-gray-400 cursor-pointer" onClick={() => {
                    router.push("/dashboard")
                }} />
                <h1 className="text-[20px] md:text-[28px] pb-4 md:pb-0 font-semibold text-gray-900">Create Hiring Group</h1>
            </div>

            {/* Job Description Section */}
            <div className='p-5 pb-8 md:pb-0  border border-[#ECEDEF] rounded-[8px] bg-white'>
                <div className="mb-6">
                    <div className="bg-white rounded-lg p-4 border border-[#B6BAC1]" style={{ boxShadow: '2px 2px 0px 0px #1B69F81A' }} >
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                {/* <Image src={lock} width={24} height={24} alt='job description' /> */}
                                <h3 className="text-[18px] font-semibold text-gray-900">Job description</h3>
                            </div>
                            <button
                                onClick={() => setShowFullDescription(!showFullDescription)}
                                className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-sm"
                                type="button"
                            >
                                <span>Show More</span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${showFullDescription ? 'rotate-180' : ''}`} />
                            </button>
                        </div>
                        <p className="text-[#596171] text-sm leading-relaxed">
                            {showFullDescription ? jobDescription : jobDescriptionShort}
                        </p>
                    </div>
                </div>

                {/* Required Skills Section */}
                <div className="mb-6">
                    <h3 className="text-[20px] font-semibold text-gray-900 mb-1">Required Skills</h3>
                    <p className="text-gray-500 text-sm mb-4">
                        We&apos;ve extracted skills from the job description. You can modify them as needed.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4 rounded-lg px-4 py-2 border border-[#B6BAC1]" style={{ boxShadow: '2px 2px 0px 0px #1B69F81A' }}>
                        {skills && skills.map((skill: string, index: number) => (
                            <div
                                key={`${skill}-${index}`}
                                className="flex items-center gap-1 bg-[#E8F0FE] text-blue-600 rounded-full px-3 py-1 text-sm"
                            >
                                <span>{skill}</span>
                                <button
                                    onClick={() => removeSkill(index)}
                                    className="rounded p-0.5 hover:to-blue-900 transition-colors ml-1"
                                    type="button"
                                    aria-label={`Remove ${skill} skill`}
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                        <input
                            type="text"
                            value={newSkill}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyPress}
                            placeholder="Add a skill..."
                            className="flex-1 min-w-[120px] text-sm focus:outline-none bg-transparent pl-2"
                        />
                    </div>
                </div>


                {/* </div> */}

                {/* Group Name Section */}
                <div className="mb-8">
                    <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Group name</h3>
                    <div className="relative">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                            <Users className="w-4 h-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={groupName || ""}
                            onChange={handleGroupNameChange}
                            className="w-full pl-9 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm border border-[#B6BAC1]" style={{ boxShadow: '2px 2px 0px 0px #1B69F81A' }}
                            placeholder="Enter group name"
                        />
                    </div>
                    <p className="text-gray-500 text-xs mt-2">
                        This helps you organize hiring groups by job title, experience or location.
                    </p>
                </div>

                {/* Create Button */}
                <div className='flex justify-center items-center w-full'>
                    <div className="relative inline-block group w-full">
                        <Button
                            variant="cubic"
                            onClick={() => {
                                setLoading(true)
                                handleCreateHiringGroup()
                            }}
                            className="relative z-10 peer active:translate-x-1 active:translate-y-1 overflow-visible border-slate-800 text-sm font-medium leading-tight bg-white border text-slate-800 w-full 
                                    h-9 transition-transform duration-20
                                    "
                        >
                            <span className="absolute inset-0 overflow-hidden">
                                <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-full"></span>
                            </span>
                            <span className="relative z-10">{loading ? (
                                <div className="h-[18px] flex justify-center items-center">
                                    <CustomSpinner />
                                </div>
                            ) : (
                                "Create Hiring Group"
                            )}</span>
                        </Button>
                        <div
                            className="absolute top-1 left-1 h-9 w-full bg-black border border-slate-800 rounded-lg transition-all duration-150 group-hover:top-1.5 group-hover:left-1.5"
                            id="shadow-button"
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkillsPage;