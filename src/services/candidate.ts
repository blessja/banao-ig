import { CadidateForPosting, UploadResumeParams } from "@/lib/interfaces";
import { getToken } from "@/services/getToken";
import apiHandler from "./apiHandler";

export const addCandidateAPI = async (candidateData: CadidateForPosting) => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/add-candidate`,
      {
        method: "POST",
        body: JSON.stringify(candidateData),
        headers: {
          Authorization: `${token}`, //temporary token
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
    console.error("Error creating hiring group:", error);
    return null;
  }
};

export const addCandidateFromExcelAPI = async (
  file: File,
  hiringGroupId: number,
  round_id: number
) => {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/add-candidate-excel?hiring_group_id=${hiringGroupId}&round_id=${round_id}`;
  const formData = new FormData();
  formData.append("excel_file", file);
  try {
    const token = await getToken();

    const response = await apiHandler(url, {
      method: "POST",
      headers: {
        Authorization: `${
          token ||
          "faf53e02724bfddf210fde861a99f0702ad485b599970256d746fac7652db5b1"
        }`, //temporary token
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("There was an error uploading the file:", error);
    throw error;
  }
};

export const searchCandidatesInRound = async (
  round_id: number | string,
  search: {
    search_param: string;
    page_no: number;
    page_offset: number;
  }
) => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/search-candidates/${round_id}`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify(search),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const getAllCandidatesByRound = async (
  round_id: number | string,
  filters?: {
    status?: string[];
    deadline?: string[];
    score_range_max?: string;
    score_range_min?: string;
    page_no?: number;
    page_offset?: number;
  }
) => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/list-candidates/${round_id}`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify(filters),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const importCandidatesFromPrevRound = async (
  round_id: number | string,
  score: number
) => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/import-from-previous-round`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          round_id: round_id,
          score_threshold: score,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const uploadResumeAPI = async ({ file, token }: UploadResumeParams) => {
  const url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/upload-resume?token=${token}`;
  const formData = new FormData();
  formData.append("resume", file);

  try {
    const response: any = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.warn("dataaaa", data);

    if (!response.ok) {
      throw new Error(data.error || data.message);
    }

    return data;
  } catch (error: any) {
    console.error("There was an error uploading the resume:", error);
    return { status: "error", message: error };
    // throw error;
  }
};

export const moveCandidateToNextRoundAPI = async (
  currentRoundId: number,
  candidate_ids: number[]
) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/send-to-next-round`,
      {
        method: "POST",
        body: JSON.stringify({ round_id: currentRoundId, candidate_ids }),
        headers: {
          Authorization: `${token}`, //temporary token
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
    console.error("Error creating hiring group:", error);
    return null;
  }
};

export const deleteCandidatesAPI = async (
  candidate_ids: number[],
  round_id?: number
) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/delete-candidates`,
      {
        method: "POST",
        body: JSON.stringify({ candidate_ids, round_id }),
        headers: {
          Authorization: `${token}`, //temporary token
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
    console.error("Error creating hiring group:", error);
    return null;
  }
};

export const candidateInterviewReportAPI = async (
  candidateId: number,
  roundId: number
) => {
  try {
    const token = await getToken();

    console.log("tum", token);

    console.log(
      "srvice",
      `/interview-results?candidate_id=${candidateId}&round_id=${roundId}`
    );
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/interview-results?candidate_id=${candidateId}&round_id=${roundId}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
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
    console.error("Error fetching interview report details:", error);
    return null;
  }
};

export const candidateAssessmentReportAPI = async (
  candidateId: number,
  roundId: number
) => {
  try {
    const token = await getToken();

    // console.log("tum", token);

    // console.log(
    //   "srvice",
    //   `/assessment-results?candidate_id=${candidateId}&round_id=${roundId}`
    // );
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/assessment-results?candidate_id=${candidateId}&round_id=${roundId}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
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
    console.error("Error fetching interview report details:", error);
    return null;
  }
};


export const candidateCallScreeningReportAPI = async (
  candidateId: number,
  roundId: number
) => {
  try {
    const token = await getToken();

    // console.log("tum", token);

    // console.log(
    //   "srvice",
    //   `/assessment-results?candidate_id=${candidateId}&round_id=${roundId}`
    // );
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/call-screening-results?round_id=${roundId}&candidate_id=${candidateId}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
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
    console.error("Error fetching interview report details:", error);
    return null;
  }
};

export const candidateInterviewReportAntiCheatDataAPI = async (
  candidate_id: number,
  round_id: number
) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/anti-cheat-images?candidate_id=${candidate_id}&round_id=${round_id}&page=1&per_page=100`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`, //temporary token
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
    console.error("Error fetching interview report details:", error);
    return null;
  }
};

export const previousRoundDataAPI = async (
  candidateId: number,
  roundId: number
) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/previous-round-results?round_id=${roundId}&candidate_id=${candidateId}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`, //temporary token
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
    console.error("Error fetching interview report details:", error);
    return null;
  }
};

export const downloadReportAPI = async (candidateId: number, roundId: number) => {
  try {
    const token = await getToken();
    
    // If no token, you might want to handle this case
    if (!token) {
      throw new Error('No authorization token available');
    }

    console.log(token)
    
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/download-report?candidate_id=${candidateId}&round_id=${roundId}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "text/html"
        },
        
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error("Failed while downloading PDF", error);
    throw error;
  }
};


export const reportIssue = async (data : {token : string ; email : string ; phone ?: string}) =>{
  try {
     const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/report-issue`,
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data2 = await response.json();
    return data2;
  } catch (error) {
    console.log("error sending report",error)
  }
}