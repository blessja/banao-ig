import { createHiringGropupPayload, CreateHiringGroupRes } from "@/lib/interfaces";
import apiHandler from "./apiHandler";
import { getToken } from "./getToken";
import { SkillRes } from "./interface";

export const getRoles = async () => {
  try {
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/role`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data.roles);
    return data.roles;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};


  export const getSkiilsBasedONJD = async (
  job_description: string
) : Promise<SkillRes | null> => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/hiring-group/skills-with-jd`,
      {
        method: "POST",
        body: JSON.stringify({ job_description: job_description }),
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error getting skills`);
    }

    return response.json();
  } catch (error) {
    console.error("Error getting skills");
    return null;
  }
};


export const createHiringGropuWithJD = async (
data: createHiringGropupPayload
): Promise<CreateHiringGroupRes | null> => {
try {
const token = await getToken();
const response = await apiHandler(
`${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/hiring-group/create-with-jd`,
{
method: "POST",
body: JSON.stringify(data),
headers: {
Authorization: `${token}`,
"Content-Type": "application/json",
},
}
);

if (!response.ok) {
throw new Error(`Error getting skills`);
}

return response.json();
} catch (error) {
console.error("Error getting skills");
return null;
}
};
