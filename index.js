const express= require("express")

const app = express()

require('dotenv').config()

app.listen(process.env.PORT, ()=>{
    console.log(`The server running at ${process.env.PORT}`);
    
})

