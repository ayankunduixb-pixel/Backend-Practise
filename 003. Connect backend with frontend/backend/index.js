import express from "express"
import cors from "cors"

let app = express()
const port = 8000

app.use(cors({
    "origin": "http://localhost:5173"
}))

app.get("/",(req,res) =>{
    res.json({name:"Ayan Kundu",age:20})
})

app.listen(port, () =>{
    console.log("server is started...");
})