const mongoose=require("mongoose")

const {Schema}=mongoose;
const UrlShema=new Schema({
LINK:{
    type:String,
    unique:true,
    required:true
},
Short:{
    type:String,
    unique:true,
    required:true,
   
}



})

const Url=mongoose.model("Url",UrlShema)
module.exports=Url;