const giftIdeaDao = require("../../dao/giftIdea.dao");
const dao = new giftIdeaDao();

async function listAbl(req, res) {
    try {
        const { receiverID } = req.query;

        if (receiverID !== undefined &&
            (typeof receiverID !== "string" ||
                !/^[a-f0-9]{32}$/.test(receiverID))) {
            throw {
                status: 400,
                message: "Invalid receiver ID"
            };
        }

        let giftIdeas;

        if (receiverID !== undefined) {
            giftIdeas = await dao.listByReceiverId(receiverID);
        } else {
            giftIdeas = await dao.listGiftIdea();
        }

        res.status(200).json(giftIdeas);

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = listAbl;