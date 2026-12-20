const giftReceiverDAO = require("../../dao/giftReceiver.dao");
const dao  =  new giftReceiverDAO();

async function listABL(req,res) {
    try {
        const giftReceivers = await dao.listGiftReceivers();
        res.json(giftReceivers);
    } catch (err) {
        res.status(err.status ?? 500).json({
            error: "Could not load receivers because: " +  err.message
        });
    }

}
 module.exports = listABL;

