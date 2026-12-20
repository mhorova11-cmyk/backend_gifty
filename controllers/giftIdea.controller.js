const express = require("express")
const router = express.Router();

const listGiftIdeasABL = require("../abl/giftIdeas/list.abl");
const getGiftIdeas = require("../abl/giftIdeas/get.abl");
const createGiftIdea = require("../abl/giftIdeas/create.abl");
const updateGiftStatus = require("../abl/giftIdeas/update.abl");
const deleteGiftIdea = require("../abl/giftIdeas/delete.abl");

//LIST ALL GIFT IDEAS OR BY GOFT RECEIVER
router.get("/list", listGiftIdeasABL)


//GET GIFT BY ID
router.get("/get", getGiftIdeas);

//CREATE NEW GIFT IDEA
router.post("/create", async (req, res) => {
    await createGiftIdea(req, res);
})

//UPDATE GIFT STATUS
router.patch("/update", async (req, res) => {
    await updateGiftStatus(req, res);
})

//DELETE GIFT IDEA

router.delete("/delete", async (req, res) => {
    await deleteGiftIdea(req, res);
})

module.exports = router;
