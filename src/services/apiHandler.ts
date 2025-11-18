
import { signout } from "./authentication";
import { getGlobalRouter } from "./routerServices";
import { showToast } from "./tostServices";

const apiHandler = async (url: string, options: RequestInit = {}) => {
  
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      if (response.status === 401) {
        showToast({
          description: "Another login detected, you can only use one login at a time.",
          variant: "destructive",
        });
        await signout();
      window.location.reload()
        throw new Error("Invalid token. Logging out...");
      }
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error("API Error:", error);
    throw error; 
  }
};

export default apiHandler;
