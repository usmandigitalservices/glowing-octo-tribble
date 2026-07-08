import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import User from './src/model/userModel.js'; // FIX 1: You must import your User model here!
import mongoose from 'mongoose';
dotenv.config();

connectDB();

// Middlewares...
const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

// User Add API Route:
app.post(
    "/user/add",
    async (req, res) => {
        try {
            // FIX 2: You must extract the variables from req.body first
            const { username, email, password } = req.body;

            // 400 Validation
            if (!email || !username || !password) {
                return res.status(400).send({
                    status: false,
                    message: "All Fields Are Required !"
                });
            }

            // FIX 3: Added 'await' so the database finishes saving before proceeding
            const newUser = new User({ username, email, password });
            await newUser.save();

            // 201 (Created) or 200 (OK):
            return res.status(201).send({
                status: true,
                message: "User Added Successfully !"
            });

        } catch (error) {
            // Log the exact error to your console so you can debug it
            console.error("Database Error Details:", error);

            // 500:
            return res.status(500).send({
                status: false,
                message: "Internal Server Error",
                error: error.message // Optional: Includes the real error message for debugging
            });
        }
    }
);

const port = process.env.PORT || 5000;

app.listen(
    port,
    () => {
        console.log(`Your Server is Running at http://localhost:${port}`);
    }
);
