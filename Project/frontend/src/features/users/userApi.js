import axiosInstance from "../../services/axiosInstance";



export const fetchUsersAPI = async (search = "")=>{
    const res = await axiosInstance.get(`/admin/users?search=${search}`);
    return res.data;
}

export const deleteUserAPI = async (id) =>{
     const res = await axiosInstance.delete(`/admin/users/${id}`);
     return res.data;
}

export const updateUserAPI = async(id,data)=>{
    const res = await axiosInstance.put(`/admin/users/${id}`,data)
    return res.data;
}