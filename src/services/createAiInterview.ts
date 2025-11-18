import { getToken } from "@/services/getToken";
import { SkillsResponse } from "./interface";

export const getSkills = async (id : string) : Promise<SkillsResponse | null> => {
  try {
    const token = await getToken();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/hiring-group/skills?group_id=${id}`,
      {
        method: "Get",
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
    return data;
  } catch (error) {
    console.error("Error creating hiring group:", error);
    return null;
  }
};

export const createInterview = async (sendData:any) => {
  try {
    const token = await getToken();
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/schedule-interview`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating hiring group:", error);
    return null;
  }
};