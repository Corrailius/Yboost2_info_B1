import {Request, Response} from 'express';
import { RegisterUser } from '../service/users.service';

export const CreateUser = async (req: Request, res: Response) => {
    const result = await RegisterUser(req.body, res);
    res.json(result);
}