import User from "../models/user.model.js";
import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcrypt";

export const signUp=async(req,res,next)=>{
    try{
        const user = new User(req.body);
        const token = generateToken(user);
        await user.save();
        res.status(201).json({ user, token });
    }
    catch(err){
        return next(err);
    }
}
export const login=async (req,res,next)=>{
    try{
        const user = await User.authenticate(req.body.email, req.body.password);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const token = generateToken(user);
        res.status(200).json({ message: "Login successful", user, token });
    }
    catch(err){
        return next(err);
    }
}
export const getAllUsers=async (req,res,next)=>{
    try{
        const users = await User.find();
        res.status(200).json(users);
    }
    catch(err){ 
        return next(err);
    }
}
export const getUserById=async(req,res,next) =>{ 
    try{
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    }
    catch(err){
        return next(err);
    }
}
export const updateUser=async(req,res,next)=>{
    try{
        const user= await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        for (const key of ["name", "email", "phone","password"]) {
            if(req.body[key] !== undefined){
                user[key] = req.body[key];
            }
        }
        await user.save();
        res.status(200).json(user);
    }
    catch(err){
        return next(err);
    }
}
export const deleteUser=async(req,res,next)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch(err){
        return next(err);
    }
}