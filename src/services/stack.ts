export const getPageData = async (key: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/page/get-content?key=${key}`,
      {
        method: "GET",
      }
    );

    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};
