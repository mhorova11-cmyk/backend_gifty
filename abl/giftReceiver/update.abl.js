const giftReceiverDAO = require("../../dao/giftReceiver.dao");
const dao = new giftReceiverDAO();

const avj = require("../../utils/avj.utils");
const createSchema = require("../../schemas/giftReceiver/create.schema");

const schema = {
    ...createSchema,
    properties: {
        ...createSchema.properties,
        receiverID: {
            type: "string",
            pattern: "^[a-f0-9]{32}$"
        }
    },
    required: ["receiverID"],
    additionalProperties: false
};

async function updateGiftReceiver(req, res) {
    try {
        const validation = avj.validate(schema, req.body);

        if (!validation) {
            throw {
                status: 400,
                message: avj.errors
            };
        }

        const newGiftReceiver = req.body;

        const updatedGiftReceiver =
            await dao.updateGiftReceiver(newGiftReceiver);

        res.status(200).json(updatedGiftReceiver);

    } catch (err) {
        res.status(err.status ?? 500).json({
            error: err.message
        });
    }
}

module.exports = updateGiftReceiver;