import cors from "cors";
export const setup=cors({
    origin: ['*','http://localhost:5173'],
    credentials:true,
    methods:['GET','POST','PUT','PATCH','DELETE'],
    allowedHeaders:['content-type','Authorization']
})

