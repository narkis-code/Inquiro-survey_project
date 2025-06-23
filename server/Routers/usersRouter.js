import express from 'express';

import * as userController from '../Controllers/usersController.js';


const myRouter=express.Router();

/*✅*/myRouter.get('/', userController.getAllUsers);
/*✅*/
/*✅*/myRouter.get('/:id', userController.getUserByID);
/*✅*/
/*✅*/myRouter.get('/:email', userController.getUserByEmail);
/*✅*/
/*✅*/myRouter.post('/',userController.createUser);
/*✅*/
/*✅*/myRouter.put('/:id',userController.updateUser);
/*✅*/
/*✅*/myRouter.delete('/:id',userController.deleteUser);


export default myRouter;