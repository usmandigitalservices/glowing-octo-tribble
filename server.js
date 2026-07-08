import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './src/config/db.js';
dotenv.config();

connectDB();

// Middlewares...
const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

const port = process.env.PORT || 5000;

app.listen(
    port,
    () => {
        console.log(`Your Server is Running at http://localhost:${port}`);
    }
);