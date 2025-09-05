const jwt=require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');

const userMiddleware=async(req,res,next)=>{
    const {token}=req.cookies;

    //check if token is blocked
    const isBlocked=await redisClient.exists(`token:${token}`);
    if(isBlocked) res.status(401).json({msg:'token does not exist'});
        
    if(!token){
        return res.status(401).json({msg:'login first!!! token does not exist'});
    }
    const payload=jwt.verify(token, process.env.SECRET_KEY);
    if(!payload){
        return res.status(401).json({msg:'payload does not exist'});
    }

    const {_id}=payload;
    if(!_id){
        return res.status(401).json({msg:'id does not exist'});
    }
    const dbUser=await User.findById(_id);
    if(!dbUser){
        return res.status(401).json({msg:'user has been deleted from database'});
    }

    req.user=dbUser;
    req.id=_id;

    next();




}
module.exports=userMiddleware;