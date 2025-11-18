import { getToken } from "@/services/getToken";
import apiHandler from "./apiHandler";

export const createTopic = async (
  topic_name: string,
  question_bank_id: number
) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/topic/create`,
      {
        method: "POST",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic_name,
          question_bank_id,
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
export const getTopics = async (
  role_id: number | undefined,
) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/topic`,
      {
        method: "POST",
        headers: {
          Authorization: `${token
            }`, //temporary token
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role_id,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    // console.log("data", data);  
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

export const getCodingTopics = async (
) => {
  try {
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-topic`,
      {
        method: "GET",
        headers: {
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
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};

