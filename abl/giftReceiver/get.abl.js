const giftReceiverDAO = require("../../dao/giftReceiver.dao");
const dao = new giftReceiverDAO();

async function getGiftReceiver(req, res) {
    try {
        const id = req.query.id;

        if (typeof id !== "string" || !/^[a-f0-9]{32}$/.test(id)) {
            throw {
                status: 400,
                message: "Invalid receiver ID"
            };
        }

        const giftReceiver = await dao.getGiftReceiver(id);

        if (!giftReceiver) {
            throw {
                status: 404,
                message: "No Gift Receiver found."
            };
        }

        res.status(200).json(giftReceiver);

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = getGiftReceiver;