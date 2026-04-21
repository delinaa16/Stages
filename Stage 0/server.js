const express = require("express");
const cors = reqire("cors")

const app = express();

app.use(cors({origin: "*"}));

app.get("/",(req,res)=>{
    res.send("API is running")
});

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});