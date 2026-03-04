import {Router} from 'express';
import {CreateUser} from '../controller/user.controller';

const userRouter = Router();

userRouter.post('/users', CreateUser);

export default userRouter;
