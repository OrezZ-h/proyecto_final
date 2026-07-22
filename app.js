import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

const app = express();

app.get ("/patitos", (req, res)=>{
    res.send("Hola este es mi primer endpoint");
})
app.get ("/utma", (req, res)=>{
    res.send("ya vamonos");
})




app.listen(4000, () => {
    console.log("si se escucha el servidor");
});


