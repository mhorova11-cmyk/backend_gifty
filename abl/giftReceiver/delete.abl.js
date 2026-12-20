const giftReceiverDAO = require("../../dao/giftReceiver.dao");
const dao = new giftReceiverDAO();

const giftIdeaDAO = require("../../dao/giftIdea.dao");
const giftDAO = new giftIdeaDAO();

async function deleteGiftReceiver(req, res) {
    try {
        const id = req.body.id;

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
                message: "Gift receiver not found"
            };
        }

        const relatedGiftIdeas = await giftDAO.listByReceiverId(id);

        for (const giftIdea of relatedGiftIdeas) {
            await giftDAO.deleteGiftIdea(giftIdea.id);
        }

        await dao.deleteGiftReceiver(id);

        res.status(204).end();

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = deleteGiftReceiver;