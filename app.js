const express = require("express");
var cors = require("cors");
const mongoose = require("mongoose");
const routes = require("./api/routes/Router")

const app = express();
app.use(express.json());
app.use(cors());
app.use("/",routes)

const mongooseLink = "mongodb+srv://mohamed:123456780@cluster0.ynlu3ty.mongodb.net/"

 mongoose.connect(mongooseLink);

mongoose.connection.on("connected", () => {
  console.log("mongo connected");

});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});


// app.post("/getallProducts", (req, res)=> {
//   const {tax} = req.body || {}

//   res.status(200).json ([
//     {
//       name: "cola" , 
//       price: 100 * (1+ tax),

//     },
//     {
//       name: "zero" , 
//       price : 12 *(1 + tax)

//     }
//   ]);

// });

module.exports = app;