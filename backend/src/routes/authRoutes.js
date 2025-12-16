import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

const generateToken = (userID) => {
    return jwt.sign({userID}, process.env.JWT_SECRET, {expiresIn: '15d'});
}

router.post("/register", async (req, res) =>{
    try {
        const { username, email, course, password, confirmPassword } = req.body;

        if (!username || !email || !course || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are required." });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long." });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match." });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({ message: "Email is already registered." });
        }

        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(400).json({ message: "Username is already taken." });
        }

const profileImage = `https://api.dicebear.com/9.x/adventurer/png?seed=${username}&size=128`;

        const user = new User({
            username,
            email,
            course,
            password,
            confirmPassword,
            profileImage,
        });

        await user.save();

        const token = generateToken(user._id);
        res.status(201).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                profilePic: user.profileImage,
            }
        })

    } catch (error) {
        console.error("Error in register route", error);
        return res.status(500).json({ message: "Internal server Error" });
    }
});

router.post("/login", async (req, res) =>{
    try {
        const { email, password } = req.body;

        if (!email || !password) return res.status(400).json({ message: "All fields are required." }); 

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid Credentials" });

        const token = generateToken(user._id);
        res.status(201).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                profilePic: user.profileImage,
            }
        })
        
    } catch (error) {
        console.error("Error in login route", error);
        return res.status(500).json({ message: "Internal server Error" });
    }
});   



export default router;