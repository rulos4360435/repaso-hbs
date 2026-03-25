const express=require("express");
const { create }=require("express-handlebars")
require("dotenv").config()
require("./database/db")

const app=express()
const hbs=create({
    extname:".hbs",
    partialsDir:["views/components"],
})

app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');
app.use(express.urlencoded({extended:true}))
app.use("/",require("./router/Home"));
app.use("/login",require("./router/Login"));
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>console.log("la app funciona correctamente" + PORT))