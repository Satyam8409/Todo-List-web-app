const validator=require('validator');

const validateUser=async(userData)=>{
    const mandatoryField=['firstName','emailId','password'];
    const isAllField= mandatoryField.every(key=> key in userData);

    if(!isAllField){
        throw new Error("API-Level-validation fails atleast 1 required field is not present");
    }
    
    if(!validator.isEmail(userData.emailId)){
        throw new Error("API-Level-validation fails email format is incorrect")
    }
    if(!validator.isStrongPassword(userData.password)){
        throw new Error("API-Level-validation fails password is weak (password must have 1 upper case 1 specila character & length atleast 8)")
    }
    if(!(userData.firstName.length>2 && userData.firstName.length<20)){
        throw new Error("API-Level-validation fails firstName length has to be in bw 2 and 20")
    }

}

module.exports=validateUser;