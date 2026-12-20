const giftIdeaDAO = require("../../dao/giftIdea.dao.js");
const dao = new giftIdeaDAO;
const giftReceiverDAO = require("../../dao/giftReceiver.dao");
const receiverDAO =  new giftReceiverDAO();

const avj = require("../../utils/avj.utils");
const schema = require("../../schemas/giftIdea/create.schema");

async function createGiftIdea(req, res)  {
    try {
        const {name, price, status, link, receiverID} = req.body

        const validation = avj.validate(schema, req.body)
        if (!validation) {
        throw{
            status: 400,
            message: avj.errors,
        }
        }

        const giftReceiver = await receiverDAO.getGiftReceiver(receiverID)
        if (!giftReceiver) {
            return res.status(404).send('No such gift receiver');
        }

        const giftIdea = {name, price, status, link, receiverID};
        const newGiftIdea = await dao.createGiftIdea(giftIdea);
        res.json(newGiftIdea);
    }
    catch (err) {
        res.status(err.status ?? 500).json({error:err.message});
    }
}

module.exports = createGiftIdea;