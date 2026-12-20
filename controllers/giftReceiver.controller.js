const express = require("express");
const router = express.Router();

//LIST ALL RECEIVERS
const listGiftReceivers = require("../abl/giftReceiver/list.abl");
router.get("/list", listGiftReceivers);


//GET RECEIVER BY ID
const getGiftReceiver = require("../abl/giftReceiver/get.abl");
router.get("/get", getGiftReceiver);

//CREATE A NEW RECEIVER
const createGiftReceiver = require("../abl/giftReceiver/create.abl");
router.post("/create", async (req, res) => {
    await createGiftReceiver(req,res) ;
});

//UPDATE GIFT RECEIVER
const updateGiftReceiver = require("../abl/giftReceiver/update.abl");
router.patch("/update", async (req, res) => {
    await updateGiftReceiver(req,res) ;
})
// DELETE GIFT RECEIVER
const deleteGiftReceiver = require("../abl/giftReceiver/delete.abl");
router.delete("/delete", async(req, res) => {
    await deleteGiftReceiver(req,res) ;
});


module.exports = router;