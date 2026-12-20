const GiftIdeaDAO = require("../../dao/giftIdea.dao");
const dao = new GiftIdeaDAO();

async function deleteGiftIdea(req, res) {
    try {
        const id = req.body?.id;

        if (typeof id !== "string" ||
            !/^[a-f0-9]{32}$/.test(id)) {
            throw {
                status: 400,
                message: "Invalid gift idea ID"
            };
        }

        await dao.deleteGiftIdea(id);

        res.status(204).end();

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = deleteGiftIdea;