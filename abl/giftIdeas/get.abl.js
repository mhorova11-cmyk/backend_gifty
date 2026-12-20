const giftIdeaDAO = require("../../dao/giftIdea.dao");
const dao = new giftIdeaDAO();

async function getGiftIdeas(req, res) {
    try {
        const id = req.query.id;

        if (typeof id !== "string" ||
            !/^[a-f0-9]{32}$/.test(id)) {
            throw {
                status: 400,
                message: "Invalid gift idea ID"
            };
        }

        const giftIdea = await dao.getGiftIdea(id);

        if (!giftIdea) {
            throw {
                status: 404,
                message: "No Gift idea found."
            };
        }

        res.status(200).json(giftIdea);

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = getGiftIdeas;