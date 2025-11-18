import { AIAssessment, Assessment } from "@/lib/interfaces";
import { getToken } from "@/services/getToken";
import apiHandler from "./apiHandler";
import { AssessmentDetailsApiResponse } from "./interface";


export const createManualAssessment = async (
  assessmentData: any
) => {
  try {

    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/schedule-assessment`,
      {
        method: "POST",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify(assessmentData),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const updateManualAssessment = async (
  assessmentData: any,
  id: any
) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/assessment/${id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify(assessmentData),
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

export const createAIAssessment = async (
  hiring_group_id:any
) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/create-ai-assessment?hiring_group_id=${hiring_group_id}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    
    // const now = new Date();
    // const deadline = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
		// const formattedDeadline = deadline.toISOString().slice(0, 19);
    // const assessmentData = {
    //   hiring_group_id: hiring_group_id,
    //   assessment_detail: {
    //     topics: data.topics
    //   },
    //   coding_detail: {                  //hard-coded coding detail
    //     "no_of_questions": 3,
    //     "topic": [
    //       {
    //         "id": 1,
    //         "topic_name": "Array"
    //       },
    //       {
    //         "id": 2,
    //         "topic_name": "String"
    //       }
    //     ],
    //     "difficulty": 2
    //   },
    //   assessment_settings: {
    //     photos_per_minute: 1,
    //     no_of_warnings: 2,
    //   },
    //   deadline: formattedDeadline
    // }
    // await createManualAssessment(assessmentData);
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const assessment_detail = async ( assessment_token:string) : Promise<AssessmentDetailsApiResponse | null> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/assessment-details/${assessment_token}`,
      {
        method: "GET",       
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

export const generate_assessment = async ( assessment_token:string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/generate-assessment/${assessment_token}`,
      {
        method: "GET",       
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

export const evaluate_assessment = async (
  token: string,data_to_send:object
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/evaluate-assessment/${token}`,
      {
        method: "POST",
        headers: {          
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data_to_send),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const skipCodingQuestion = async (
  token: string, body:any
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-assessment/skip-question?token=${token}`,
      {
        method: "POST",
        headers: {          
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};


export const get_image = async (
data_to_send:object
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/question/get-image`,
      {
        method: "POST",
        headers: {          
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data_to_send),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const assessment_topic_detail = async (
  id: any
) => {
  try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/assessment/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
};


export const start_assesment = async (
  InterviewToken : string
) => {
  try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/start-assessment?token=${InterviewToken}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
};



export const get_assessment_index = async (
  InterviewToken : string
) => {
  try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/assessment/get-index?token=${InterviewToken}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
};



export const get_assessment_question = async (
  InterviewToken : string,
  index : number
) => {
  try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/assessment/get-question?token=${InterviewToken}&index=${index}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
};

export const submit_assessment_question = async (
  InterviewToken : string,
  payload : {index : number , answer : number[]}
) => {
  try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/assessment/submit?token=${InterviewToken}`,
      {
        method: "POST",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        },
        body : JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
};


export const get_coding_question = async (InterviewToken : string) =>{
    try {

    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/assessment/get-coding-question?token=${InterviewToken}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
}


export const getSampleQuestionAssessment = async (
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
  try {
     const token = await getToken();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/assessment/sample-questions`,
      {
        method: "POST",
        body: JSON.stringify({ topic , group_id }),
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        signal, 
      },
      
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
