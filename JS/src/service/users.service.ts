import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import db from '../../db';
import { Register } from '../types/register';

export const RegisterUser = async (req: Request<{}, {}, Register>, res: Response) => {
    const { username, email, password } = req.body;
    
    const existing = await db.user.findUnique({ where: { email: req.body.email } });
    if (existing) return res.status(409).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(req.body.password, 10);

    const newUser = await db.user.create({
        data: { username: req.body.username, email: req.body.email, password: hashed }
    });

    return res.status(201).json({ message: "User created successfully" });

};