import { getToken } from "./getToken";

export const joinWishilistAPI = async (email: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/stay-updated`,
      {
        method: "POST",
        body: JSON.stringify({ email }),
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

export const joinContactAPI = async (obj: {
  name: string;
  email: string;
  phone: string;
}) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/contact-us`,
      {
        method: "POST",
        body: JSON.stringify(obj),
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

export const bookDemo = async ({
  data: { phone, user_id },
}: {
  data: { phone: string; user_id: number };
}) => {
  try {
    const token = await getToken();
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/book-demo`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${token}`
        },
        body: JSON.stringify({ phone, user_id }),
      }
    );
    return await res.json();
  } catch (error) {
    console.error("error while booking demo", error);
    return null;
  }
};
