const giftIdeaDAO = require("../../dao/giftIdea.dao");
const dao = new giftIdeaDAO();

const avj = require("../../utils/avj.utils");
const createSchema = require("../../schemas/giftIdea/create.schema");

const schema = {
    ...createSchema,
    properties: {
        id: {
            type: "string",
            pattern: "^[a-f0-9]{32}$"
        },
        name: createSchema.properties.name,
        price: createSchema.properties.price,
        status: createSchema.properties.status,
        link: createSchema.properties.link
    },
    required: ["id"]
};

async function updateGiftIdea(req, res) {
    try {
        const newGiftIdea = req.body;

        if (!avj.validate(schema, newGiftIdea)) {
            throw {
                status: 400,
                message: avj.errors
            };
        }

        const updatedGiftIdea = await dao.updateGiftIdea(newGiftIdea);

        res.status(200).json(updatedGiftIdea);

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = updateGiftIdea;