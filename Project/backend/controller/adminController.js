import { use } from "react";
import User from "../models/User.js";


export const getUser = async(req,res)=>{

    const {search} = req.query

    let filter = {};

    if(search){

        const regex = new RegExp(search,"i");

        filter  = {$or :[{name : regex},{email : regex}]}
    }

    const users = await User.find(filter).select('-password');

    res.status(200).json(users)
     
}

export const deleteUser = async (req,res)=>{

    await User.findByIdAndDelete(req.params.id);
    res.json({message : "User deleted"});
}



export const editUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, role } = req.body;

  const requesterId = req.user?.userId?.toString();
  const targetId = req.params.id?.toString();

  if (name) {
    user.name = name;
  }

  // Prevent admins from changing their own role
  if (requesterId !== targetId && role) {
    user.role = role;
  }

  await user.save();

  const updatedUser = await User.findById(user._id).select('-password');
  res.status(200).json(updatedUser);
};