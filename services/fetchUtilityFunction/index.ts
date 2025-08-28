
type MethodsType="POST"|"GET"|"PUT"|"PATCH"|"DELETE";

export const utilityApiRequest=async(
    URL:string,
    method:MethodsType,
    body?:any,
  headers = { "Content-Type": "application/json" }
)=>{
    try {
        // Public url in development :http://localhost:3000/ , when you deployment use vercel deploy management and make sure to adding vercel Url! 
        if(!process.env.NEXT_PUBLIC_API_URL||!URL){
            throw new Error("URL not found this error come from services/fetchUtilityFunction/index.ts -> POST API");
        }
        const response=await fetch(`${process.env.NEXT_PUBLIC_API_URL+URL}`,{
            method,
            headers,
            body:body?JSON.stringify(body):undefined,
            cache:"no-store"
        });
        const data=await response.json();
        return data;
        // Maybe toast notification
    } catch (error) {
        throw new Error (`API request failed: ${error}, this error come from services/fetchUtilityFunction/index.ts->POST API`);
    }
}