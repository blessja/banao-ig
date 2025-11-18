import {
  QuestionPart,
  SkillsData,
} from "@/app/(authenticated-routes)/dashboard/[groupId]/[roundId]/interviewReport/[candidateId]/page";
import { getToken } from "./getToken";
import { CheatingStaus } from "@/app/(authenticated-routes)/dashboard/[groupId]/[roundId]/interviewReport/[candidateId]/components/component4";
import { Transcripts } from "@/app/(authenticated-routes)/dashboard/[groupId]/[roundId]/interviewReport/[candidateId]/components/transcripts";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL_THIRD;

// types for APIResponses

export interface SkillsApiResponse {
  skills_based_reviews: SkillsData[];
  final_summary : string
}
export interface CodingDetailsResponse {
  coding_details: {
    question:
      | { question: QuestionPart[] }
      | { question: { question: QuestionPart[] } };
    status: "success" | "fail";
    source_code: string;
  }[];
}

export interface CandidateDetailsResponse {
  candidate_details: {
    final_video_url: string | null;
  };
}

export interface CheatingStatusResponse {
  cheating_status: CheatingStaus;
}
export interface PsychometricResponse {
  psychometric_report: string;
  status: string;
}
export interface TranscriptsResponse {
  transcripts: Transcripts[];
}

/** Generic fetch function */
const fetchWithAuth = async <T>(
  endpoint: string,
  candidate_id: number,
  round_id: number
): Promise<T | null> => {
  const token = await getToken();

  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}?candidate_id=${candidate_id}&round_id=${round_id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: T = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
};

/** Endpoint functions */
export const getCodingDetails = (candidate_id: number, round_id: number) =>
  fetchWithAuth<CodingDetailsResponse>(
    "interview-results/coding-details",
    candidate_id,
    round_id
  );

export const getTranscripts = (candidate_id: number, round_id: number) =>
  fetchWithAuth<TranscriptsResponse>(
    "interview-results/transcripts",
    candidate_id,
    round_id
  );

export const getSummaries = (candidate_id: number, round_id: number) =>
  fetchWithAuth("interview-results/summaries", candidate_id, round_id);

export const getSkillsReviews = (candidate_id: number, round_id: number) =>
  fetchWithAuth<SkillsApiResponse>(
    "interview-results/skills-reviews",
    candidate_id,
    round_id
  );

export const getCandidateDetails = (candidate_id: number, round_id: number) =>
  fetchWithAuth<CandidateDetailsResponse>(
    "interview-results/candidate-details",
    candidate_id,
    round_id
  );

export const getCheatingStatus = (candidate_id: number, round_id: number) =>
  fetchWithAuth<CheatingStatusResponse | null>(
    "interview-results/cheating-status",
    candidate_id,
    round_id
  );

// below are post method calls
export const getPsychometrics = async (
  candidate_id: number,
  round_id: number
): Promise<PsychometricResponse | null> => {
  const token = await getToken();
  try {
    const response = await fetch(`${BASE_URL}/psychometric-report`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        candidate_id,
        round_id,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: PsychometricResponse = await response.json();
    console.log("API response:", data);

    return data;
  } catch (error) {
    console.error(`Error fetching /psychometric-report:`, error);
    return null;
  }
};

export const getInterviewStrengths = async (
  candidate_id: number,
  round_id: number
) => {
  const token = await getToken();
  try {
    const response = await fetch(`${BASE_URL}/interview-strengths`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        candidate_id: `${candidate_id}`,
        round_id: `${round_id}`,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API response:", data);

    return data;
  } catch (error) {
    console.error(`Error fetching /psychometric-report:`, error);
    return null;
  }
};

//geting url for video
export const getPresignedUrl = async (final_video_url: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/presigned-url?object_name=${final_video_url}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error("Error while fetching presigned URL:", error);
    return null;
  }
};

export const donwloadAllReport = async ( hr_id : number , round_id : number , candidate_ids : number[]) => {
  try {
      const token = await getToken();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/get-score-pdf`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
           Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          hr_grp_id: hr_id,
          round_id: round_id,
          candidate_ids: candidate_ids,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`download all report: ${response.status}`);
    }

    // Check if the response is a PDF (binary) or JSON
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/pdf')) {
      // If response is PDF binary data
      const blob = await response.blob();
      return { type: 'blob', data: blob };
    } else {
      // If response is JSON
      const data = await response.json();
      console.log(data);
      return { type: 'json', data: data };
    }
  } catch (error) {
    console.error("download all report:", error);
    return null;
  }
};




export const getInterviewDetails = async (
  round_id: number
) => {
  const token = await getToken();
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/interview/settings?round_id=${round_id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data= await response.json();
    console.log("API response:", data);

    return data;
  } catch (error) {
    console.error(`Error fetching interveiw details`, error);
    return null;
  }
};