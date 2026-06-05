import axiosInstance from "../../services/axiosInstance";


export const loginAPI =async (credentials)=>{

    const response = await axiosInstance.post('/auth/login',credentials)
    return response.data
}

export const registerAPI = async(formData)=>{
const response = await axiosInstance.post('/auth/register',formData);
return response.data
}

export const loadUserAPI = async()=>{
    const response = await axiosInstance.get('/auth/me')
    return response.data
}

export const updateProfileAPI = async (formData) => {
  const response = await axiosInstance.put(
    "/auth/profile",
    formData,
  );

  return response.data;

  
};