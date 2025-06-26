import express from 'express';

import * as dashboardController from '../Controllers/dashboardController.js';

const myRouter=express.Router();

myRouter.get('/', dashboardController.getAllstat);


export default myRouter;