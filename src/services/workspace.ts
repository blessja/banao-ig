import apiHandler from "./apiHandler";
import { getToken } from "./getToken";
//@ts-ignore
import { load } from "@cashfreepayments/cashfree-js";

export const getWorkspaceMembers = async () => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/workspace/members`,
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
    }
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error in API", error);
    return null;
  }
};

export const changeWorkspaceMemberRole = async (
  member_id: any,
  workspace_id: any,
  role: any
) => {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/workspace/edit-member-role`,
      {
        method: "POST",
        body: JSON.stringify({
          member_id: member_id,
          workspace_id: workspace_id,
          role: role,
        }),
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
    console.error("Error in API", error);
    return null;
  }
};

export const getHiringData = async () => {
  const token = await getToken();

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_THIRD}/hiring_dashboard`,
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
