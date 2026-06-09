import 'dotenv/config';
import express from 'express';
import { connectDB } from './configs/db.js';
import userRouter from "./routes/userRoutes.js";



const app = express();
await connectDB();

app.use(express.json());

app.use('/api/users', userRouter);

app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
});