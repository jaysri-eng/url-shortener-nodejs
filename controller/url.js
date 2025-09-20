const {nanoid} = require("nanoid")
const URL = require("../model/url")

async function handleGenerateShortUrl (req,res) {
    const body = req.body; 
    if (!body.url) return res.status(400).json({error: "URL is required"})
    const shortId = nanoid(8);
    await URL.create({
        shortId:shortId,
        redirectUrl: body.url,
        visitHistory: []
    });
    return res.json({id:shortId})
}

async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const res = await URL.findOne({shortId });
    res.json({totalClicks:res.visitHistory.length,analytics:res.visitHistory});
}
module.exports = {handleGenerateShortUrl,handleGetAnalytics}