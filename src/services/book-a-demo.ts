import { getToken } from "./getToken";

export const submit_demo_booking = async (payload: any) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/book-demo`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error booking a demo:", error);
    return null;
  }
};

export const get_calendar_settings = async () => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/get-calendar-settings`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        }
      }
    );

    console.log(response);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error getting calendar settings for demo:", error);
    return null;
  }
};