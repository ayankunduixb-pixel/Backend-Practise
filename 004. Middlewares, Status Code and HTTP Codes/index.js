import express from "express"

let app = express()

app.use(express.json())

let password = "ayan123";
app.use((req,res,next) => {
    if(req.body.password != password){
        res.send("Password doesn't match")
    }
    next()
})

const port = 8000
app.get("/",(req,res) => {
    res.json({name: "Ayan Kundu",age:20})
})

app.post("/",(req,res) => {
    console.log(req.body)
    res.status(200).send({success : true})
})

app.listen(port, () => {
    console.log("Server is started");
})
