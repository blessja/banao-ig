import apiHandler from "./apiHandler";
import { getToken } from "./getToken";
import { AiCallScreeningPayload } from "./interface";

export const createAiCallScreening = async (data : AiCallScreeningPayload) =>{
    try {

    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/call-screening/schedule`,
      {
        method: "POST",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data2 = await response.json();
    return data2;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
}

export const getAiCallScreening = async (id : number) =>{
    try {

    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/call-screening/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `${token
            }`,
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
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
}

export const editAiCallScreening = async (id : number, data : AiCallScreeningPayload) =>{
    try {

    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/call-screening/${id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `${token
            }`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data2 = await response.json();
    return data2;
  } catch (error) {
    console.error("Error fetching assessment topic details:", error);
    return null;
  }
}