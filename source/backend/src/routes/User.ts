//@ts-ignore

import Router from "router";
import express from "express";
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';
import {z} from "zod"
import bcrypt from 'bcrypt';
import { User } from "./../models/User";
import { auth, Sec } from "../middleware/auth";
const router = express.Router();
const data=z.object({
    username: z.string().min(5).max(15),
    password:z.string().min(8).max(20),
    email:z.email()
})


router.post("/register", async (req: any, res: any) => {

    try {
        const body=req.body
        const { username, email, password } = req.body;
        const validation=data.safeParse(body)
        if(!validation.success){
            return res.status(400).json({message:"Invalid data",errors:validation.error.message})
        }

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

const existingUser = await User.findOne({ username: username });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            userId: uuidv4(),
            username: username,
            email: email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();
        if (!savedUser) {
            throw new Error("Failed to save user");
        }
const user=savedUser.userId
        const token = jwt.sign({ user }, Sec, { expiresIn: "3d" });
        return res.json({ message: "User created successfully", token: token });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});

router.post("/login", async(req:any,res:any)=>{
    try{
        const body=req.body;
        const validation=data.safeParse(body);
        if(!validation.success){
            return res.json({message:validation.error.message})

        }
        const Check=await User.findOne({username:body.username});
        if(!Check || !(await bcrypt.compare(body.password,Check.password))){
      return   res.json({message:"User not exists please register"})
        }
        const user=Check.userId
        const token =await jwt.sign({user},Sec,{expiresIn:'3d'});
        return res.json({message:"user logged in successfully",token:token})


    }
    catch(err){
        return res.json({message:err})
    }

})
export default router;
