import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import User from './src/model/userModel.js';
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
            const { username, email, password } = req.body;

            if (!email || !username || !password) {
                return res.status(400).send({
                    status: false,
                    message: "All Fields Are Required !"
                });
            }
            const newUser = new User({ username, email, password });
            await newUser.save();

            //201

            return res.status(201).send({
                status: true,
                message: "User Added Successfully !"
            });

        } catch (error) {

            // 500:
            return res.status(500).send({
                status: false,
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
);

//API Route for fetching users 

app.get(
    "/user/fetch-all",
    async (req, res) => {
        try {

            const users = await User.find();

            //400:
            if (users.length === 0) {
                return res.status(400).send({
                    status: false,
                    message: "No Users Found !"
                });
            }

            //200:
            return res.status(200).send({
                status: true,
                message: "Users Fetched Successfully !",
                users: users
            });

        } catch (error) {
            console.log('something went wrong', error);
            //500:
            return res.status(500).send({
                status: false,
                message: "Internal Server Error"
            });
        }
    }
);

// API Route for Updating Users

app.put(
    "/user/update/:id",
    async (req, res) => {
        try {

            const { id } = req.params;
            const { username, email, password } = req.body;
            const user = await User.findByIdAndUpdate(
                id,
                {
                    username,
                    email,
                    password
                },
                {
                    new: true
                }
            );

            if (!user) {
                return res.status(404).send({
                    status: false,
                    message: "User Not Found!"
                });
            }

            // Success Response
            return res.status(200).send({
                status: true,
                message: "User Updated Successfully!",
                user: user
            });

        } catch (error) {

            console.log(error);

            return res.status(500).send({
                status: false,
                message: "Internal Server Error",
                error: error.message
            });

        }
    }
);


// Get Single User By ID:

app.get(
    "/user/:id",
    async (req, res) => {
        try {
            // const { username, email, password } = req.body;
            const { id } = req.params;

            const user = await User.findById(id);

            //404:

            if (!user) {
                return res.status(404).send({
                    status: false,
                    message: "User Not Found!"
                });
            }

            //200:
            return res.status(200).send({
                status: true,
                message: "User Found !",
                user: user
            });
        }

        catch (error) {
            console.log(error);
            //500:
            return res.status(500).send({
                status: false,
                message: "Internal Server Error"
            });
        }
    }
);

// API Route for Deleting User

// API Route for Deleting User

app.delete(
    "/user/delete/:id",
    async (req, res) => {
        try {


            const { id } = req.params;
            const user = await User.findByIdAndDelete(id);

            // Check if user exists
            if (!user) {
                return res.status(404).send({
                    status: false,
                    message: "User Not Found!"
                });
            }

            // Success Response
            return res.status(200).send({
                status: true,
                message: "User Deleted Successfully!",
                user: user
            });

        } catch (error) {

            console.log(error);

            return res.status(500).send({
                status: false,
                message: "Internal Server Error",
                error: error.message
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
