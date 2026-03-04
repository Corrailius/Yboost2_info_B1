import userRouter from "./src/routes/user.route";
import express from 'express';

const app = express();

app.use(express.json());

app.use(userRouter);
