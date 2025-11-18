

export interface Role {
  role_name: string;
  skills: string[];
  id: number | undefined;
}

export interface Candidate {
  [x: string]: any;
  candidate_id?: number;
  id: number | undefined; // this is not available on responses
  name: string;
  email?: string;
  phone?: string;
  status?: "Not Sent" | "Sent" | "Finished" | "Not Finished";
  deadline?: string;
  score?: number;
  token?: string;
  created_at?: string;
  checked?: boolean; // this is for client side only
}

export interface CadidateForPosting {
  name: string;
  email: string;
  // status: "Not Sent" | "Sent" | "Finished" | "Not Finished";
  // deadline?: string;
  hiring_group_id: number;
  round_id: number;
  phone ?: string

}

export interface CandidateFromServer {
  candidate_id: number;
  created_at: string;
  deadline: string | null;
  email: string;
  hiring_group_id: number;
  hr_id: number;
  name: string;
  phone: string | null;
  score: number | null;
  status: string;
  token: string | null;
}

export interface UploadResumeParams {
  file: File;
  token: string;
}

export interface Round {
  id: number | undefined;
  round_type?: "Assessment" | "AI Assessment" | "Interview" | "Call Screening" | "CallScreening";
  candidates?: Candidate[];
  assessment?: Assessment;
  assessment_details?:{
    assessment_detail:{
      id: number; difficulty: number; no_of_questions: number; topics: any;
    }
    assessment_settings:{
      role_id: number;
      position: string;
      years_of_experience: number;
    }
  };
  interview?: Interview; //Interview
  interview_details?:{
    interview_detail:{
      id: number; dificulty: string; no_of_questions: number; duration: number // here was a spelling mistake from backend (dificulty)
    }
    interview_settings:{
      photos_per_minute: number;
      no_of_warnings: number;
      tab_proctoring: boolean;
      Multiple_people_detection: boolean;
      Multiple_monitors_detection: boolean;
      Al_plagiarism_detection: boolean;
      Copy_Paste_tracking: boolean;
      lip_sync: boolean;
    }
  }
  updates?: any; // to be added properly
  round_no?:number;
  interview_id?:number;
  group_id?:number;
  call_screening_details?: {
    id : number;
    languages : string[];
    custom_questions : {question: string, answer: string}[];
  }
}

export interface HiringGroup {
  [x: string]: any;
  id?: number | undefined;
  group_name: string;
  role_id: number | undefined;
  experience: string;
  location: string;
  hr_id?: number | undefined;
  role?: string;
  status?: "No Updates" | "New Assessment" | "Not Finished" | "New" ;
  rounds?: Round[];
  updatesCount?: number;
}

export interface Assessment {
  id?: number;
  hiring_group_id?: number | string;
  assessment_detail?: {
    topics?: {
      id: number;
      difficulty?: number;
      difficulty_level?: number;
      no_of_questions: number;
    }[];
  };
  coding_detail:{
    no_of_questions: number, topic?:{id:number,topic_name:String}[],difficulty:number
  }
  assessment_settings: {
    photos_per_minute: number;
    no_of_warnings: number;
  };
  deadline?: string;
  round_id?: number;
}

export interface Interview {
  
  id?: number;
  hiring_group_id?: number | string;
  interview_detail?: {
    topics?: [],
    no_of_questions: number
  };
  coding_detail:{
    no_of_questions: number, topic?:{id:number,topic_name:String}[],difficulty:number
  }
  assessment_settings: {
    photos_per_minute: number;
    no_of_warnings: number;
  };
  deadline?: string;
  round_id?: number;
}

export interface AIAssessment {
  role_id: number;
  position: string;
  years_of_experience: number;
}
export interface Topic {
  topic_name?:string
  sectionKey: number
  id: number;
  questions?: any
  role_id: number|undefined;
  number_of_questions?: number;
  difficulty_level?: number;
  total_no_of_questions: number
  custom_name?:string
}

export interface PayloadForTest {
  round_id:number,candidate_ids:number[],deadline:string
}

interface InterviewSendStatusCheckCandidate {
  candidate_id: number;
  status: string;
  data: CandidateData;
}

interface CandidateData {
  token: string;
  status: string;
  deadline : string
}


export interface ApiResponseLinkStatus {
  status: string;
  data: InterviewSendStatusCheckCandidate[];
}

/************************ */

interface HiringGroupWithJd {
id: number;
group_name: string;
role_id: null | number;
jd: string;
experience: string;
location: null | string;
skills: Skill[];
workspace_id: number;
created_at: string;
}

export interface CreateHiringGroupRes {
status: string;
message: string;
hiring_group: HiringGroupWithJd;
}

/********************************** */



export interface createHiringGropupPayload {
jd: string;
skills: {
role : string,
skills : string[]
}
experience: string;
group_name: string;
}

interface Skill {
name: string;
difficulty_level: number;
category: string;
}