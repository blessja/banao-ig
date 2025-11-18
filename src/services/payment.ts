import apiHandler from "./apiHandler";
import { getToken } from "./getToken";
//@ts-ignore
import { load } from "@cashfreepayments/cashfree-js";

let cashfree: { checkout: (arg0: { paymentSessionId: any; redirectTarget: string; }) => void; };

const initializeCashfree = async () => {
  cashfree = await load({
    mode: process.env.NEXT_PUBLIC_PAYMENT_TYPE,
  });
};

export const makePayment = async (reqData: any) => {
  if (!cashfree) {
    await initializeCashfree();
  }

  const { order_amount, order_type, server_type, order_currency} = reqData;
  // const server_type = process.env.NEXT_PUBLIC_SERVER_TYPE;
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/create-cf-order`,
      {
        method: "POST",
        body: JSON.stringify({ order_amount, order_type, server_type, order_currency }),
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

    const { payment_session_id } = data;


    let checkoutOptions = {
      paymentSessionId: payment_session_id,
      redirectTarget: "_self",
      // returnUrl: `${process.env.NEXT_PUBLIC_FRONTEND_BASE_URL}/dashboard/workspacepreferences`, 
    };

    cashfree.checkout(checkoutOptions);

    // Return order_id so frontend can verify payment after Cashfree checkout
    return { payment_session_token: payment_session_id, transaction_id: data.transaction_id, order_id: data.order_id };
  } catch (error) {
    console.error("Error making payment", error);
    return null;
  }
};

export const makePaymenPhonePay = async (reqData: any) => {
  if (!cashfree) {
    await initializeCashfree();
  }

  const { order_amount, order_type} = reqData;
  const server_type = process.env.NEXT_PUBLIC_SERVER_TYPE;
  try {
    const token = await getToken();
    const response = await apiHandler(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/create-pp-order`,
      {
        method: "POST",
        body: JSON.stringify({ order_amount, order_type, server_type }),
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
    console.log("Payment data:", data);


    const { payment_session_id } = data;


    let checkoutOptions = {
      paymentSessionId: payment_session_id,
      redirectTarget: "_self",

    };

    cashfree.checkout(checkoutOptions);

    return { payment_session_token: payment_session_id, transaction_id: data.transaction_id, pay_page_url:data.pay_page_url };
  } catch (error) {
    console.error("Error making payment", error);
    return null;
  }
};

export const verifyPaymentPhonePay = async (order_id: any) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/verify-pp-order`,
      {
        method: "POST",
        body: JSON.stringify({ order_id }),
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
    console.log("Verification data:", data);
    return data;
  } catch (error) {
    console.error("Error verifying payment", error);
    return null;
  }
};


export const verifyPayment = async (order_id: any) => {
  try {
    const token = await getToken();
    const server_type = process.env.NEXT_PUBLIC_SERVER_TYPE
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/verify-cf-order`,
      {
        method: "POST",
        body: JSON.stringify({ order_id  , server :server_type}),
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
    console.log("Verification data:", data);
    return data;
  } catch (error) {
    console.error("Error verifying payment", error);
    return null;
  }
};