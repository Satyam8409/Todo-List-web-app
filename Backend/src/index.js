const express=require('express');
require('dotenv').config();
const main=require('./config/db');
const authRouter = require('./router/userAuth');
const cookieParser= require('cookie-parser');
const redisClient=require('./config/redis');
const taskRouter = require('./router/taskCreater');
const cors=require('cors');

const app=express();
app.use(express.json());
app.use(cookieParser());


app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))


app.use('/user',authRouter);
app.use('/task',taskRouter);


async function InitializeConnection(){
    await Promise.all[redisClient.connect(),main()];
    console.log('both db connection successful');

    app.listen(process.env.PORT,()=>{
        console.log('app is listening on PORT 3000');
    })  
}
InitializeConnection();