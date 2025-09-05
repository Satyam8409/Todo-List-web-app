const validateUser = require("../utils/validators");
const bcrypt= require('bcrypt');
const User = require("../models/user");
const jwt=require("jsonwebtoken");
const redisClient = require("../config/redis");

/*The res.cookie() method requires at least two arguments:
    res.cookie(name, value);

  Why We Send a Token (e.g., JWT) to the Client:
    Authentication Proof
        The token proves that the user has successfully logged in.
        It carries user identity and permissions (in encoded form).

    Stateless Session Management
        No need to store sessions on the server.
        All info is in the token, making the server scalable.

    Token Used for Future Requests
        Client sends the token with every protected request (via header or cookie).
        Server verifies the token to allow/deny access.

    Security
        Tokens (like JWT) can be signed and optionally encrypted.
        Prevents tampering and ensures the integrity of the data.
*/


const register=async(req,res)=>{
    try{
        validateUser(req.body);
        const password=req.body.password;
        req.body.password=await bcrypt.hash(password, 10);
        const dbUser= await User.create(req.body);
        const token=jwt.sign({_id:dbUser._id, emailId:dbUser.emailId},process.env.SECRET_KEY, {expiresIn:'2d'})
        res.cookie("token",token);

        const reply={
            fistName:dbUser.firstName,
            emailId:dbUser.emailId,
            _id:dbUser._id,
            role:req.user.role,
        }
        res.status(201).json({
            user:reply,
            msg:'user register successfully'
        });
    }
    catch(err){
        res.status(400).json({Error:err.message});
    }
}

// const login=async(req,res)=>{
//     try{
//         const {emailId,password}=req.body;
//         if(!emailId || !password){
//             res.status(401).json({msg:'both crediential must be sent'})
//         }
//         const dbUser=await User.findOne({emailId});
//         const validPass=await bcrypt.compare(password,dbUser.password);
//         if(!validPass){
//             res.status(401).json({msg:'invalid credential'});
//         }
//         const token=jwt.sign({_id:dbUser._id, emailId:dbUser.emailId},process.env.SECRET_KEY, {expiresIn:'2d'})
//         res.cookie("token",token);

//         const reply={
//             fistName:dbUser.firstName,
//             emailId:dbUser.emailId,
//             _id:dbUser._id,
//             role:req.user.role,
//         }
//         res.status(200).json({
//             user:reply,
//             msg:'user logined successfully'
//         })
//     }
//     catch(err){
//         res.status(400).json({error:err.message});

//     }
    
// }
const login = async (req, res) => {
    try {
        const { emailId, password } = req.body;
        
        // Check for missing credentials first.
        if (!emailId || !password) {
            return res.status(401).json({ msg: 'Both credentials must be sent.' });
        }

        const dbUser = await User.findOne({ emailId });

        // Check if the user was found.
        if (!dbUser) {
            return res.status(401).json({ msg: 'Invalid credentials.' });
        }

        const validPass = await bcrypt.compare(password, dbUser.password);
        
        // Check if the password is valid.
        if (!validPass) {
            return res.status(401).json({ msg: 'Invalid credentials.' });
        }

        const token = jwt.sign(
            { _id: dbUser._id, emailId: dbUser.emailId },
            process.env.SECRET_KEY,
            { expiresIn: '2d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 1000 * 60 * 60 * 24 * 2 // 2 days
        });

        const reply = {
            firstName: dbUser.firstName,
            emailId: dbUser.emailId,
            _id: dbUser._id,
            role: req.user.role, // Be careful with this, as req.user might not be set here.
        };

        res.status(200).json({
            user: reply,
            msg: 'User logged in successfully.'
        });

    } catch (err) {
        // Only catch unexpected errors here.
        res.status(500).json({ error: 'Something went wrong.' });
    }
};

const ForgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await UserModel.findOne({ email: email });

        if (!user) {
            return res.status(200).json({ Status: "A password reset link has been sent to your email." });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = Date.now() + 3600000; // 1 hour

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = resetTokenExpiry;
        await user.save();
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER, // Use environment variable
                pass: process.env.EMAIL_PASS  // Use environment variable
            }
        });
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Reset Password Link',
            text: `Click the link to reset your password: http://localhost:5173/reset_password/${resetToken}`
        };

        await transporter.sendMail(mailOptions);
        return res.status(200).json({ Status: "A password reset link has been sent to your email." });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Something went wrong.' });
    }
};





const getAllUser = async (req, res) => {
    try {
        // User.find() returns an array of documents
        const dbUsers = await User.find({ role: 'user' });

        // Check if no users were found
        if (dbUsers.length === 0) {
            return res.status(200).json({
                user: [], // Send an empty array if no users are found
                msg: 'No users found.'
            });
        }

        // Send the entire array of users to the client
        res.status(200).json({
            user: dbUsers,
            msg: 'Users fetched successfully.'
        });
    } catch (err) {
        // Log the error for debugging
        console.error(err);
        res.status(500).json({ error: 'Server error: ' + err.message });
    }
}

const logout=async(req,res)=>{
    try{
        const {token}= req.cookies;
        await redisClient.set(`token:${token}`, `Blocked`);
        const payload=jwt.decode(token);
        await redisClient.expireAt(`token:${token}`,payload.exp);

        res.cookie('token', null, {expires:new Date(Date.now())});
        res.json({msg:'logout successfully'});
    }
    catch(err){
        res.status(503).json({error:err.message});
    }
}

const adminRegister=async (req,res)=>{
    try{
        if(!req.body) throw new Error("body data is missing");
        
        validate(req.body);

        req.body.password=await bcrypt.hash(req.body.password,10);
        req.body.role='admin';
        const dbUser= await User.create(req.body);
        
        const token=jwt.sign({_id:dbUser.id, emailId:dbUser.emailId},process.env.SECRET_KEY,{expiresIn:'2d'});//jwt token generation
        res.cookie('token',token)
        res.status(201).send('admin registered successfully');
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
    
}

const deleteUser=async(req,res)=>{
    try{
        const id=req.id;
        if(!id){
            res.status(200).json({msg:'id does not exist'});

        }
        await User.findByIdAndDelete(id);
        res.status(200).json({msg:'user deleted successfully'});
    }
    catch(err){
        res.status(200).json({error:err.message});
    }
}



module.exports={register, login, logout, adminRegister, deleteUser, getAllUser};