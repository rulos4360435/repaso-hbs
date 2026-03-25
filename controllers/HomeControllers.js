const { nanoid }= require ('nanoid')
const URL=require("../models/Url")
const 
LeerUrl=async(req,res)=>{
        try {
            const url=await URL.find().lean()
            
            
            res.render("home",{url:url}) 
        } catch (error) {
            console.error(error);
            res.send("algo fallo")
            
        }
    
}

const eliminarUrl=async(req,res)=>{
    const {id}=req.params;
    try {
         await URL.findByIdAndDelete(id)
         res.redirect("/")
    } catch (error) {
            console.log(error);
        res.send("error algo fallo")
    }
}

const agregarUrl=async(req,res)=>{
    const {origin}=req.body;
     try {
         const url= new URL({LINK:origin,Short:nanoid(8)})
         await url.save();
         res.redirect("/");
         
     } catch (error) {
        console.log(error);
        res.send("error algo fallo")
        
     }
}
module.exports={

    LeerUrl,
    agregarUrl,
    eliminarUrl
}