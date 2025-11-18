/******************************************************** */
export interface Skill {
    name: string;
    difficulty_level: number;
    question_count: number;
}

export interface SkillsResponse {
    status: string;
    skills: Skill[];
}

/******************************************************** */
export interface SkillRes {
  role: string;
  experience_range: string;
  skills: string[];
}



/**************************************************************/

interface AssessmentDetailsTopic {
  name: string;
  difficulty_level: number;
  question_count: number;
}

interface AssessmentDetailsAssessmentDetails {
  topics: AssessmentDetailsTopic[];
}

interface AssessmentDetailsAssessmentSettings {
  photos_per_minute: number;
  no_of_warnings: number;
  tab_proctoring: boolean;
  multiple_people_detection: boolean;
  multiple_monitors_detection: boolean;
  ai_plagiarism_detection: boolean;
  copy_paste_tracking: boolean;
  full_screen_action : string;
  full_screen_mode : boolean
}

export interface AssessmentDetailsData {
  assessment_details: AssessmentDetailsAssessmentDetails;
  assessment_settings: AssessmentDetailsAssessmentSettings;
  question_count: number;
  assessment_role: string;
  coding_question_count: string;
  custom_question_count : number
}

export interface AssessmentDetailsApiResponse {
  status: "success" | "error";
  message: string;
  data: AssessmentDetailsData;
}


/************************************/

export interface InterviewDetailsResponse {
  status: string;
  message: string;
  setup: string;
  data: InterviewDetailsData;
  questions_attempted: number;
}

export interface InterviewDetailsData {
  interview_details: InterviewDetailsDetail[];
  interview_settings: InterviewDetailsSettings;
  question_count: number;
  interview_role: string;
  // JSON returns this as a string: "coding_question_count": "3"
  coding_question_count: string;
  custom_question_count : number;
}

interface InterviewDetailsDetail {
  name: string;
  difficulty_level: number;
  question_count: number;
}

export interface InterviewDetailsSettings {
  photos_per_minute: number;
  no_of_warnings: number;
  tab_proctoring: boolean;
  multiple_people_detection: boolean;
  full_screen_mode: boolean;
  multiple_monitors_detection: boolean;
  ai_plagiarism_detection: boolean;
  copy_paste_tracking: boolean;
  full_screen_action: string;
  chatgpt_intregration : boolean;
  screen_share : boolean;
  lip_sync: boolean;
  DESKTOP_ENV : boolean;
  kyc_verification : boolean
}


/*************************************** */



/*****************************************/

interface CustomQuestion {
  question: string;
  answer:   string;
}

export interface AiCallScreeningPayload {
  hiring_group_id:  number;
  languages:        string[];
  custom_questions: Record<string, CustomQuestion[]>;
}



/**************************************/