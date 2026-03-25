const mongoose = require("mongoose");
mongoose.connect(process.env.URI)
  .then(() => console.log("base de datos  conetada"))
  .catch((e) => console.log("error en base de daros" + e));
