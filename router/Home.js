const express=require("express");
const { LeerUrl, agregarUrl, eliminarUrl } = require("../controllers/HomeControllers");
const ValidarUrl = require("../middlewares/ValidarUrl");
const router=express.Router();
router.get("/",LeerUrl);
router.post("/",ValidarUrl,agregarUrl)
router.get("/eliminar/:id",eliminarUrl)
module.exports=router