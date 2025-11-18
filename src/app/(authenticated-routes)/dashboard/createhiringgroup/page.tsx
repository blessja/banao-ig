"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FetchSkills from "./components/FetchSkills";
import { createHiringGropuWithJD, getSkiilsBasedONJD } from "@/services/role";
import SkillsPage from "./components/Skiils";
import LoadingScreen from "./components/LoadingScreen";
import { SkillRes } from "@/services/interface";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/use-toast";

function Page() {
  const [loading, setLoading] = useState<boolean>(false);
  const [jobDescription, setJobDescription] = useState<string | null>(null)
  const [role, setRole] = useState<string | null>(null)
  const [Skills, setSkills] = useState<string[] | null>(null)
  const [apiResponse, setApiResponse] = useState<SkillRes | null>(null);
  const [pageNo, setPageNo] = useState<boolean[]>([
    true,
    false,
    false
  ])
  const router = useRouter()
  useEffect(() => {
    document.title = "InterviewGod - Create Hiring";

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Create Hiring");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Create Hiring";
      document.head.appendChild(meta);
    }
  }, []);

  const handleContinue = async () => {
    if (!jobDescription) {
      toast({
        title: "Job Description Required",
        duration: 5000,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const response: any = await getSkiilsBasedONJD(jobDescription)

      if (response && response?.error) {
        toast({
          title: "Invalid Job Description",
          duration: 5000,
          variant: "destructive",
        });

        router.push("/dashboard/createhiringgroup");
        setLoading(false);
        return;
      }

      if (!response) {
        toast({
          title: "Invalid Job Description",
          duration: 5000,
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      setSkills(response.skills);
      setRole(response.role)
      setApiResponse(response)
      setPageNo(prev => prev.map((_, i) => i === 2))
      setLoading(false);
    } catch (error) {
      toast({
        title: "Failed to fetch skills",
        duration: 5000,
        variant: "destructive",
      });
      setLoading(false);
    }
  }

  const handleCreateHiringGroup = async () => {
    if (!jobDescription || !role || !Skills) {
      return
    }
    try {
      const response = await createHiringGropuWithJD({
        jd: jobDescription,
        experience: apiResponse ? apiResponse.experience_range || "There was no expericance from BE" : "",
        group_name: role,
        skills: {
          role: `${apiResponse?.role}`,
          skills: Skills
        }
      });

      if (response && response?.status == "success") {
        toast({
          title: "Hiring Group Created Successfully",
          duration: 5000,
          variant: "success",
        });
        setLoading(false)
        router.push("/dashboard")
      } else {
        toast({
          title: "Something Went Wrong",
          duration: 5000,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("error creating hiring group")
      toast({
        title: "Something Went Wrong",
        duration: 5000,
        variant: "destructive",
      });

      setLoading(false)
    } finally {
      setLoading(false)
    }

  }

  const slideVariants = {
    enter: {
      x: '100%',
      opacity: 0,
    },
    center: {
      x: 0,
      opacity: 1,
    },
    exit: {
      x: '-100%',
      opacity: 0,
    },
  };

  const transition = {
    type: 'tween',
    ease: 'easeInOut',
    duration: 0.5,
  };

  return (
    <div style={{ overflowX: 'hidden' }} className="h-[800px] bg-gray-50">
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading-screen"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
          >
            <LoadingScreen />
          </motion.div>
        )}

        {!loading && pageNo[0] && (
          <div key="fetch-skills">
            <FetchSkills
              handleContinue={handleContinue}
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
            />
          </div>
        )}

        {!loading && pageNo[2] && (
          <motion.div
            key="skills-page"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
          >
            <SkillsPage
              groupName={role}
              setGroupName={setRole}
              setJobDescription={setJobDescription}
              jobDescription={jobDescription}
              skills={Skills}
              setSkills={setSkills}
              handleCreateHiringGroup={handleCreateHiringGroup}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Page;
