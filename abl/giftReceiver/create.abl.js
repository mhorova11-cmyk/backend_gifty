
const giftReceiverDAO = require("../../dao/giftReceiver.dao")
const dao = new giftReceiverDAO()

const avj = require("../../utils/avj.utils");
const schema = require("../../schemas/giftReceiver/create.schema");

async function createGiftReceiver(req, res) {
   try {
       const {name, birthdate} = req.body;

       const validation = avj.validate(schema, req.body);
       if (!validation) {
           throw{
               status: 400,
               message: avj.errors
           }
       }

       const giftReceiver = {name, birthdate};
       const newGiftReceiver = await dao.createGiftReceiver(giftReceiver);


       res.json(newGiftReceiver);
   }
   catch(error){
       res.status(error.status ?? 500).json({error:error.message})
   }
}
module.exports = createGiftReceiver;