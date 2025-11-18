import { getToken } from "@/services/getToken";
import apiHandler from "./apiHandler";

export const login = async (
  email: string,
  captcha?: string,
  captcha_type?: string
) => {
  try {
    ///Data to Send
    const sendData = {
      email: email,
      otp_type: "login",
      "g-recaptcha-response": captcha,
      captcha_type: captcha_type,
    };

    localStorage.setItem("email", email);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/send-otp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log(sendData);
    if (!response.ok) {
      const data = await response.json();

      return data;
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();

      return data;
    }
  } catch (error) {
    console.error("Error sending Otp :", error);
    return { message: "User does not exist" };
  }
};

export const login_confirm = async (email: string, code: string) => {
  try {
    ///Data to Send
    const sendData = {
      email: email,
      otp: code,
      // Type the data to send here
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log("senddataaa", sendData);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();
      localStorage.setItem("user_id", data?.user_id || "");
      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};

export const detail = async () => {
  try {
    const token = await getToken();

    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/detail`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    console.warn("responseeeee", response);
    // Check if the request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Parse the response as JSON
    const data = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error; // Rethrow the error so it can be handled by the caller
  }
};

export const signup = async (
  email: string,
  captcha?: string,
  captcha_type?: string
) => {
  try {
    ///Data to Send
    const sendData = {
      email: email,
      otp_type: "signup",
      "g-recaptcha-response": captcha,
      captcha_type: captcha_type,
    };

    localStorage.setItem("email", email);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/send-otp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );

    if (!response.ok) {
      const data = await response.json();
      return data;
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();
      console.log(data);

      return data;
    }
  } catch (error) {
    console.error("Error fetching hiring groups:", error);
    return null;
  }
};
export const email_confirm = async (email: string, code: string) => {
  try {
    ///Data to Send
    const sendData = {
      email: email,
      otp: code,
      // Type the data to send here
    };
    if (typeof window !== "undefined") {
      sessionStorage.setItem("otp", code);
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/verify-otp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log(sendData);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();

      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};
//export const resend_otp = async (email: string) => {
//    try {
//        // Make the API request to resend the OTP
//        const response = await fetch('/api/auth/resendOtp', {
//            method: 'POST',
//            headers: {
//                'Content-Type': 'application/json',
//            },
//            body: JSON.stringify({ email }),
//        });
//
//        // Check if the response is OK
//        if (!response.ok) {
//            throw new Error(`Error: ${response.statusText}`);
//        }
//
//        // Parse and return the response data
//        const data = await response.json();
//        return data;
//    } catch (error) {
//        // Handle errors appropriately
//        console.error("Error resending OTP:", error);
//        throw new Error("Failed to resend OTP");
//    }
//};

export const name_register = async (
  email: string,
  otp: string,
  invite_token: string,
  name: string
) => {
  try {
    ///Data to Send
    const sendData = {
      email: email,
      name: name,
      otp: otp,
      invite_token: invite_token,
      // Type the data to send here
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/signup`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log(sendData);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();

      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};

export const check_invite = async (token_invite: string) => {
  try {
    // const token = await getToken();

    const sendData = {
      token: token_invite,
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/check-invite`,
      {
        method: "POST",
        headers: {
          // Authorization: `${token}`,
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
    console.error("Error Receiving Code:", error);

    return null;
  }
};
export const check_workplace = async () => {
  const token = await getToken();

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/detail`,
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
    } else {
      const data = await response.json();

      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};
export const create_workplace = async (name: string) => {
  const token = await getToken();
  try {
    ///Data to Send
    const sendData = {
      name: name,
      // Type the data to send here
    };
    console.log(token);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/create`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log(localStorage.getItem("token"));

    console.log(sendData);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};

export const invite = async (emails: any) => {
  const token = await getToken();
  try {
    ///Data to Send
    const sendData = {
      emails: emails,
      // Type the data to send here
    };

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/send-invite`,
      {
        method: "POST",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sendData),
      }
    );
    console.log(sendData);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();

      console.log(data);

      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);
    return null;
  }
};
export const generate_invite = async () => {
  const token = await getToken();

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/workspace/generate-invite`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    console.log(token);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    } else {
      const data = await response.json();

      console.log(data);

      return data;
    }
  } catch (error) {
    console.error("Error Receiving Code:", error);

    return null;
  }
};

export const signout = async () => {
  try {
    await fetch("/api/auth/deleteToken", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error Receiving Code:", error);
  }
};

export const editWorkSpace = async (data: {
  workspace_id: number;
  workspace_name?: string;
  workspace_logo?: string;
  gst_in?: string;
  country?: string;
}) => {
  try {
    const token = await getToken();
    console.log(JSON.stringify(data));
   const res =  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/workspace/edit`, {
      method: "POST",
      headers: {
        Authorization: `${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return await res.json()

  } catch (error) {
    return null;
    console.error("Error Receiving Code:", error);
  }
};
