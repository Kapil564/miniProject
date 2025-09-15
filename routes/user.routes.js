import express from 'express';
import User from '../model/User.model.js';
import { generateToken } from '../config/Token.js';
import bcrypt, { hash } from "bcrypt"
const router = express.Router();
router.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        if(!username||!password){
            return(401).json({message:"all fields are needed"})
        }
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt)
        const user = await User.create({
            username:username,
            password:hashedPassword});

        if(user){
            res.status(201).json({
                _id: user._id,
                username: user.username,
                token:generateToken(user._id),
                message:"user created successfully"
            });
        }else{
            res.status(400).json({ message: 'Invalid user data' });
        }
    }catch(error){
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields Required" });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(400).json({ message: "Password Incorret" });
    }
     const token = generateToken(user._id)

     res.cookie('token', token , {
         httpOnly:true,
         sameSite:true,
         maxAge: 30*24*60*60*1000 
     })

    res.status(200).json({
      _id: user._id,
      username: user.username,
      token: token,
      message: "Login successful"
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});
export default router;