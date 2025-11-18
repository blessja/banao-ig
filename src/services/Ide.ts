export const ideRun = async (
    body: any
) => {
    try {

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-assessment/test`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            }
        );

        if (!response.ok) {
            throw new Error(`error running ide test Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error running code", error);
        return null;
    }
};

export const checkRun = async (body:any) => {
    try {
        console.warn("Request Body:", body);

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-assessment/check-run`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error check running code", error);
        return null;
    }
};

export const ideSubmit = async (body:any,token:string) => {
    try {

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-assessment/submit?token=${token}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error submitting code", error);
        return null;
    }
};

export const checkSubmit = async (body:any,token:string) => {
    try {

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/coding-assessment/check-submit?token=${token}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Error check running code", error);
        return null;
    }
};

export const getLanguage = async (token :string) =>{
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_SECOND}/get-languages?token=${token}`,{
            method : "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log("error while getting error",error)
    }
}