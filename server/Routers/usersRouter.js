import express from 'express';

import * as userController from '../Controllers/usersController.js';
import { verifyToken } from '../Middleware/outh.js';


const myRouter=express.Router();

myRouter.get('/', userController.getAllUsers);

myRouter.get('/',verifyToken, userController.getUserByID);

myRouter.post('/register',userController.register);
myRouter.post('/login',userController.login);

myRouter.put('/',verifyToken,userController.updateUser);

myRouter.delete('/',verifyToken,userController.deleteUser);


export default myRouter;