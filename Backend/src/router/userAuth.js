const express= require('express');
const {register, login, logout, deleteUser, adminRegister, getAllUser} = require('../controllers/userAuthent');
const userMiddleware = require('../middleware/userMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


const authRouter=express.Router();

authRouter.post('/register',register);
authRouter.post('/login',login);
// authRouter.post('/forgot-password',ForgotPassword);
// authRouter.post('/reset-password',ResetPassword);
authRouter.post('/logout',userMiddleware,logout);
authRouter.delete('/delete',userMiddleware,deleteUser);
authRouter.get('/allUser',adminMiddleware,getAllUser);

//separate path for adimn register
authRouter.post('/admin/register', adminMiddleware, adminRegister);


authRouter.get('/check',userMiddleware ,(req,res)=>{
    const reply={
        firstName:req.user.firstName,
        emailId:req.user.emailId,
        _id:req.user.id,
        role:req.user.role,
    }
    res.status(201).json({
        user:reply,
        msg:'valid user',
    })

})


module.exports=authRouter;