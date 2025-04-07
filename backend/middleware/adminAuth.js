import jwt from "jsonwebtoken";

const adminAuth = (req,res,next)=>{
    try{
        const {token} = req.headers;
        if(!token){
            return res.json({success:false,message:"Unauthorized"});
            
        }
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        const adminString = process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD;
        if(token_decode !== adminString){
            return res.json({success:false,message:"Unauthorized"});
        }   
        next();
    }catch(error){
        console.log(error);
        res.status(500).json({message:error.message});
    }
}   

export default adminAuth;
