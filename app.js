const express = require('express');
const app = express();
require("dotenv").config()

const router = express.Router();

app.use("/", router);
app.use(express.json())


const giftReceivers = require("./controllers/giftReceiver.controller");
app.use("/giftReceivers", giftReceivers);


const giftIdeas = require("./controllers/giftIdea.controller");
app.use("/giftIdeas", giftIdeas);



app.listen(process.env.PORT, () => console.log("App runnning on port " + process.env["PORT"]));