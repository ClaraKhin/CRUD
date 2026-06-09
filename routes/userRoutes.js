import express from 'express';
import { createUser, deleteUser, getUserById, getUsers, updateUser, } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.post('/users', createUser);
userRouter.get('/users', getUsers);
userRouter.get('/users/:id', getUserById);
userRouter.put('/users/:id', updateUser);
userRouter.delete('/users/:id', deleteUser);

export default userRouter;
