
const Task = require("../models/task");



const createTask=async(req,res)=>{
    const {title}= req.body;
    console.log("all data sent from frontend ",req.body);
    
    if(!title){
        res.status(400).json({msg:'title is required field'});
    }
    console.log('this is id who created this task');
    console.log(req.id);
    
    const dbTask= await Task.create({
        ...req.body,
        taskCreator:req.id,
    })
    res.status(200).json({msg:'task created successfully'});

}

// module.exports=createTask;


const updateTask=async(req,res)=>{
    const {id}=req.params;
    if(!id){
        res.status(400).json({msg:'id is missing'});
    }
    const updatedTsk= await Task.findByIdAndUpdate(id, {...req.body}, {runValidators:true, new:true});
    res.status(200).json({updatedPrbm:updatedTsk}); 
}


const deleteTask=async(req,res)=>{
    const {id}= req.params;
    if(!id){
        res.status(400).json({msg:'id is missing'});
    }
    const dbDelTask=await Task.findByIdAndDelete(id);
    res.status(200).json({msg:'task deleted successfully'});
}

const getAllTask=async(req,res)=>{
    const allDbProbm=await Task.find({});
    res.status(200).json({allProblem:allDbProbm});
}

const userAllTask=async(req,res)=>{
    const userId=req.id
    // const allDbProbm=await Task.find(userId);
    const allDbProbm = await Task.find({ taskCreator: userId });
    res.status(200).json({allProblem:allDbProbm});
}

const getTaskById=async(req,res)=>{
    const {id}=req.params
    // const allDbProbm=await Task.find(userId);
    const specificData = await Task.findById(id);
    res.status(200).json({specificTask:specificData});
}


module.exports={createTask,updateTask,deleteTask,getAllTask,userAllTask,getTaskById}
