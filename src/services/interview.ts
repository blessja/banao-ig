import { PayloadForTest } from "@/lib/interfaces";
import { getToken } from "@/services/getToken";
import apiHandler from "./apiHandler";
import { InterviewDetailsResponse } from "./interface";

export const sendInterviewAPI = async (payload: PayloadForTest) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/candidate/send-test-link`,
      {
        method: "POST",
        body: JSON.stringify(payload),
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
    console.error("Error In Sending Interview:", error);
    return null;
  }
};

export const CheckTokenStatus = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}//check-token-status?token=${token}`,
      {
        method: "Get",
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
    console.error("Error creating hiring group:", error);
    return null;
  }
};

export const startInterviewAPI = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/start-interview?token=${token}`,
      {
        method: "POST",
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
    console.error("Error in starting interview:", error);
    return null;
  }
};

export const sendAudioAPI = async (token: string, audio: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/transcribe?token=${token}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ audio }),
      }
    );

    if (!response.ok) {
      throw new Error(`error while sending audio! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error In Creating Audio :", error);
    throw new Error(`Error In Creating Audio : ${error}`);
    return null;
  }
};

export const sendVideoAPI = async (
  token: string,
  video: Blob,
  presignedUrl: string
) => {
  // console.log("SAVING TO CLOUDFLARE INSIDE SERVICE");
  try {
    const response = await fetch(`${presignedUrl}`, {
      method: "PUT",
      headers: {
        "Content-Type": "video/webm",
      },
      body: video,
    });
    // console.log(response);

    // if (!response.ok) {
    //   throw new Error(`error while sending video Status: ${response.status}`);
    // }

    return response;
  } catch (error) {
    console.log("Error in uploading video blobs to cloudflare:", error);
    throw new Error(`"Error in uploading video blobs to cloudflare ${error}`);
    return null;
  }
};

export const antiCheatAPI = async (token: string, image: string) => {
  console.log({ token, image });
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/anti-cheat`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          image,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error In Creating Anti Cheating:", error);
    return null;
  }
};
export const postCheatingType = async (
  token: string,
  cheating_type: string
) => {
  console.log({ token, cheating_type });
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/update-cheating-status`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          cheating_type,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error In Creating Post Cheating:", error);
    return null;
  }
};
export const candidateFeedbackAPI = async (
  token: string,
  feedback: string,
  rating: number
) => {
  console.log({ token, feedback, rating });
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/candidate/feedback`,
      {
        method: "POST",
        headers: {
          // Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          feedback,
          rating,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error submitting candidate feedback:", error);
    return null;
  }
};
1;

export const checkResumeStatus = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/check-resume-status?token=${token}`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      throw new Error(`error checking resume , response : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while checking for the resume status:", error);
    throw new Error(
      `Error while checking for the resume status error : ${error}`
    );
    return null;
  }
};

export const checkInterviewSendStatus = async ({
  round_id,
  candidate_ids,
}: {
  round_id: number;
  candidate_ids: number[];
}) => {
  try {
    const token = await getToken();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/send-link-status`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          round_id,
          candidate_ids,
        }),
      }
    );
    return await response.json();
  } catch (error) {
    console.error("error while fetching interview status check");
    return null;
  }
};

export const testMic = async (audio: string, expected_text: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/test-audio`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ audio, expected_text }),
      }
    );
    return await response.json();
  } catch (error) {
    console.error("error while testing mic");
    return null;
  }
};

export const getInterviewDetails = async (
  token: string
): Promise<InterviewDetailsResponse | null> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/interview-details/${token}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `error getting interview details , response : ${response}`
      );
    }
    return await response.json();
  } catch (error) {
    console.error("error while fetching interview deatils");
    return null;
  }
};

export const updateInterview = async (interviewData: any, id: any) => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/interview/${id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `${token}`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify(interviewData),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching updating interview :", error);
    return null;
  }
};

export const markTerminated = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/mark-terminated?token=${token}`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      throw new Error(`error checking resume , response : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while checking for the resume status:", error);
    throw new Error(
      `Error while checking for the resume status error : ${error}`
    );
    return null;
  }
};

export const chatWithGpt = async (
  token: string,
  question: string,
  query: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/interview/candidate-query-answer?token=${token}`,
      {
        method: "POST",
        body: JSON.stringify({ question, query }),
      }
    );

    if (!response.ok) {
      throw new Error(`error checking resume , response : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while checking for the resume status:", error);
    return null;
  }
};

export const cameraTest = async (image: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/camera-test`,
      {
        method: "POST",
        body: JSON.stringify({ image }),
      }
    );

    if (!response.ok) {
      throw new Error(`error checking camera : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while error checking camera:", error);
    return null;
  }
};

export const getSampleQuestionInterview = async (
  {
    topic,
    group_id,
  }: {
    topic: {
      name: string;
      difficulty_level: number;
      question_count: number;
    };
    group_id: number;
  },
  signal?: AbortSignal
) => {
  const token = await getToken();

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/interview/sample-questions`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, group_id }),
        signal, 
      }
    );

    if (!response.ok) {
      throw new Error(`error checking camera : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while error checking camera:", error);
    return null;
  }
};

export const getLipSyncUploadUrl = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/camera-test-upload-url?token=${token}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`error checking camera : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error while error checking camera:", error);
    return null;
  }
};

export const uploadLipSync = async (video: Blob, presignedUrl: string) => {
  try {
    // Use only Content-Type header like the working Python code
    const response = await fetch(`${presignedUrl}`, {
      method: "PUT",
      headers: {
        "Content-Type": "video/webm",
      },
      body: video,
    });

    if (!response.ok) {
      console.error(
        "Upload failed with status:",
        response.status,
        response.statusText
      );

      let errorText = "";
      try {
        errorText = await response.text();
        console.error("Upload error details:", errorText);
      } catch (e) {
        console.error("Could not read error response");
      }

      throw new Error(
        `Upload failed with status: ${response.status} - ${errorText}`
      );
    }

    return response;
  } catch (error) {
    console.log(
      "Error in uploading video blobs to cloudflare for lipsync:",
      error
    );
    throw new Error(
      `Error in uploading video blobs to cloudflare for lipsync: ${error}`
    );
  }
};

export const testLipSync = async (token: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/lip-sync-test`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      }
    );

    if (!response.ok) {
      throw new Error(`error checking lipsync status : ${response}`);
    }
    return await response.json();
  } catch (error) {
    console.error("error checking lipsync status: ", error);
    return null;
  }
};

export const uploadVideo = async (url: string, video: Blob) => {
  try {
    const presigned = encodeURIComponent(url);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/upload-video-to-presigned-url?presigned_url=${presigned}`,
      {
        method: "POST",
        body: video,
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Upload failed (${response.status}): ${text}`);
    }
    return await response.json();
  } catch (error) {
    console.error("error uploading video:", error);
    return null;
  }
};

export const kycUrlGenerate = async (
  uniqueId: string,
  token: string,
  doc_type: "AADHAAR" | "PAN",
  redirect_url : string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/digilocker/create-url`,
      {
        method: "POST",
        body: JSON.stringify({
          unique_id: uniqueId,
          doc_type: [doc_type],
          token: token,
          redirect_url: redirect_url,
          environment: 'prod',
        }),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`error getting kyc url`);
    }
    return await response.json();
  } catch (error) {
    console.error("error getting kyc url");
    return null;
  }
};

export const kycStatusCheck = async (uniqueId: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/digilocker/status?unique_id=${uniqueId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`error getting kyc status`);
    }
    return await response.json();
  } catch (error) {
    console.error("error getting kyc status");
    return null;
  }
};

export const faceVerification = async (
  name: string,
  uniqueId: string,
  selfie: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/kyc/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          unique_id: uniqueId,
          selfie: selfie,
        }),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`error in face verification`);
    }
    return await response.json();
  } catch (error) {
    console.error("error in face verification");
    return null;
  }
};

export const get_interview_question = async ( token : string, previousQuestionId?: string) =>{
 try {
    const url = previousQuestionId 
      ? `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/get-next-question?token=${token}&question_id=${previousQuestionId}`
      : `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/get-next-question?token=${token}`;
    
    const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`error fetching next interview question, HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    // console.log("question_id--->", data);
    return data;
  } catch (error) {
    console.error("Error creating hiring group:", error);
    return null;
  }
}



export const submit_interview_question = async ( 
  token : string, 
  audio_base64 : string, 
  index : number, 
  question_id : string, 
  is_last_chunk: boolean,
  interview_ended ?: boolean
) =>{
 try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/submit-answer?token=${token}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
          body: JSON.stringify({audio_base64, index, question_id, is_last_chunk, interview_ended}),
      }
    );

    if (!response.ok) {
      throw new Error(`error while submitting audio, HTTP error! Status: ${response.status}`);
    }
    // console.log("question_id--->",question_id)
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error creating hiring group:", error);
    return null;
  }
}