import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

//ADD RESUME API CALL - POST(reqBody)

export const addResumeAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,reqBody)
}

//add resume history api call-POST(reqBody)
export  const addHistoryAPI =async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/history`,reqBody)
}
//get resume history API
export const getHistoryAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/history`,{})
}

//delete resume history
export const deleteHistoryAPI = async(id)=>{
    return await commonAPI('DELETE',`${serverURL}/history/${id}`,{})
}

//get resume by api call -get (id)
export const getAResumeAPI = async(id)=>{
    return await commonAPI('GET',`${serverURL}/history/${id}`,{})
}

//update resume
export const updateAResumeAPI = async(id,reqBody)=>{
    return await commonAPI('PUT',`${serverURL}/history/${id}`,reqBody)
}
