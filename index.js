const express = require("express")
const {connectToMongoDb} = require("./connect")
const urlRoute = require("./routes/url")
const {URL} = require("./model/url")
const app = express();

const PORT = 3000

connectToMongoDb('mongodb://localhost:/short-url')
.then(()=> console.log("MongoDb connected"));

app.use(express.json());

app.use("/url",urlRoute);

app.use("/:shortId",async (req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    },{$push:{
        visitHistory: {
            timestamp: Date.now(),
        }
    }});
    res.redirect(entry.redirectUrl);
})

app.listen(PORT, ()=>console.log("Server started at port",PORT));