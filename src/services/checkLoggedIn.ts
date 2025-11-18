import { getToken } from "@/services/getToken";

// export const isLoggedIn = (cookieName: any) => {
//   const name = `${cookieName}=`;
//   const decodedCookie = decodeURIComponent(document.cookie);
//   const cookieStart = decodedCookie.indexOf(name);

//   if (cookieStart === -1) {
//     return null;
//   }

//   let cookieValue = decodedCookie.substring(cookieStart + name.length);
//   const cookieEnd = cookieValue.indexOf(';');

//   if (cookieEnd !== -1) {
//     cookieValue = cookieValue.substring(0, cookieEnd);
//   }

//   return cookieValue;
// }
export const isLoggedIn = async () => {
  const token = await getToken();
  return token !== null && token !== undefined;
};