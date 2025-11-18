import { HiringGroup } from "@/lib/interfaces";
import { getToken } from "@/services/getToken";
import { group } from "console";
import apiHandler from "./apiHandler";

export const getAllHiring = async (page_no?: number, page_offset?: number) => {
  try {
    const token = await getToken();
    let url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/hiring-group`;
    if (page_no !== undefined && page_offset !== undefined) {
      url += `?page_no=${page_no}&page_offset=${page_offset}`;
    }
    const response = await apiHandler(
      url,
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
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};
export const createHiring = async (
  hiringData: HiringGroup,

) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/hiring-group/create`,
      {
        method: "POST",
        body: JSON.stringify(hiringData),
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
    console.log(data);
  } catch (error) {
    console.error("Error creating hiring group:", error);
    return null;
  }
};
export const editHiring = async (reqData: any) => {
  try {
    const { experience, location, role, groupId } = reqData;
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/hiring-group/${groupId}`,
      {
        method: "PATCH",
        body: JSON.stringify({experience,location,role}),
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
    return data;
  } catch (error) {
    console.error("Error editing hiring group:", error);
    return error;
  }
};
export const getSingleHiring = async (id: string | number,) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/hiring-group/${id}`,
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
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};
export const deleteSingleHiring = async (id: string | number,) => {
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/hiring-group/${id}`,
      {
        method: "DELETE",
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
    return data;
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};
