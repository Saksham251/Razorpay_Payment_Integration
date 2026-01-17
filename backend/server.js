const express = require("express");
const router = require("./routes/payments.routes");
const cors = require("cors");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/api/v1/",router);
app.get("/",(req,res)=>{
    res.send("Payment Gateway Integration");
});

app.listen(PORT,()=>{
    console.log(`Server is listening on the PORT ${PORT}`);
});