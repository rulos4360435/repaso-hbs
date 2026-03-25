const {URL}=require("url"); 
const ValidarUrl=(req,res,next)=>{
try {
    const {origin}=req.body;
    const UrlFront=new URL(origin)
    if (UrlFront.origin !=="null") {
        return next()
    }
    else{
        throw new Error("no valida")
    }
}

catch (error) {
    return res.send("url no valida")
}
}
module.exports=ValidarUrl