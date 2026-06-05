
import User from "../models/User.js";


export const getProfile = async(req,res)=>{
    try {
        const user = await User.findById(req.user._id).select('-password');

        if(!user) {
            return res.status(404).json({message: "User not found"});
        }

        res.set('Cache-Control','no-store');
        res.status(200).json(user)
    } catch (error) {
        console.log("Get profile error:", error);
        res.status(500).json({message: "Error fetching profile"})
    }
}

export const updateProfile = async (req,res)=>{
    try {
        const user = await User.findById(req.user._id);

        if(!user) {
            return res.status(404).json({message: "User not found"});
        }

        if(req.body.name){
            user.name = req.body.name
        }

        if(req.file){
            user.profileImage = `/uploads/${req.file.filename}`
        }
        
        await user.save()

        const updatedUser = await User.findById(user._id).select('-password');

        res.set('Cache-Control','no-store');
        res.status(200).json(updatedUser)
    } catch (error) {
        console.log("Update profile error:", error);
        res.status(500).json({message: "Error updating profile", error: error.message})
    }
}

// export const uploadProfileImage = async(req,res)=>{

//     const user = await User.findById(req.user._id);

//     if(req.file){
//         user.profileImage = `/uploads/${req.file.filename}`
//     }

//     await user.save();

// const updatedUser = await User.findById(user._id).select('-password');

// res.status(200).json(updatedUser)
// }