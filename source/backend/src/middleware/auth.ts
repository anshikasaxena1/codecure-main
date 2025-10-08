import jwt from "jsonwebtoken"
export const Sec="Aryan"

export const auth=(req:any,res:any,next:any)=>{
    const token=req.header.authorization.split(" ")[1];
    try{
        if(!token){
            return res.json({message:"No token found"})
        }
        const x=jwt.verify(token,Sec,(err:any,data:any)=>{
            if(err){
                return res.json({message:err})
            }
            req.user=data.user;
            next();

        })

    }
    catch(err){
        return res.json({err})
    }
    
}