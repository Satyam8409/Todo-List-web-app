
const express= require('express');
const {createTask,updateTask,deleteTask,getAllTask,userAllTask,getTaskById} = require('../controllers/userTask');

const userMiddleware = require('../middleware/userMiddleware');
// const createTask = require('../controllers/userTask');


const taskRouter=express.Router();

taskRouter.post('/create',userMiddleware,createTask);
taskRouter.put('/update/:id',userMiddleware,updateTask);
taskRouter.delete('/delete/:id',userMiddleware,deleteTask);
taskRouter.get('/getAllTask',userMiddleware,getAllTask);
taskRouter.get('/getUserAllTask',userMiddleware,userAllTask);
taskRouter.get('/getTaskById/:id',userMiddleware,getTaskById);



module.exports=taskRouter;