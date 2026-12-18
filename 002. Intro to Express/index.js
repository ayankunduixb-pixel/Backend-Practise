import express from "express"

const app = express();
const port = 8000;

app.get("/",(req,res) => {
    res.json({name: "Ayan", age : 20});
})
app.get("/about",(req,res) => {
    res.send("about page");
})
app.get("/contact",(req,res) => {
    res.send("Contact page");
})

app.listen(port, ()=>{
    console.log(`Server is started at ${port}`);
})

// get,post ,query etc..