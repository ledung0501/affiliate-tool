const express = require("express")
const bodyParser = require("body-parser")
const { nanoid } = require("nanoid")

const app = express()
app.use(bodyParser.json())
app.use(express.static("public"))

let links = []

const AFF_ID = "AFF_DEMO_123"

app.post("/api/create",(req,res)=>{

let url = req.body.link

let affiliate = url + "?aff_id=" + AFF_ID

let short = nanoid(5)

links.push({
short,
url:affiliate,
clicks:0
})

res.json({
short:`/${short}`,
affiliate
})

})

app.get("/:code",(req,res)=>{

let link = links.find(l=>l.short===req.params.code)

if(!link) return res.send("Not found")

link.clicks++

res.redirect(link.url)

})

app.listen(3000,()=>console.log("Running"))