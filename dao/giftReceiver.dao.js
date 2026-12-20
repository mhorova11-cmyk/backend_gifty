const path = require("path");
const fs = require("fs/promises");
const crypto = require("crypto");

const DEFAULT_DATA_PATH = path.join(
    __dirname, "../Data", "giftReceivers.json"
);

class GiftReceivers {

    constructor(dataPath) {
        this.dataPath = dataPath
            ? dataPath
            : DEFAULT_DATA_PATH;
    }

    // LIST ALL GIFT RECEIVERS
    async listGiftReceivers() {
        const giftReceivers = await this._loadGiftReceivers();

        return giftReceivers;
    }

    // GET GIFT RECEIVER BY ID
    async getGiftReceiver(id) {
        const giftReceivers = await this._loadGiftReceivers();

        return giftReceivers.find(
            receiver => receiver.receiverID === id
        );
    }

    // LOAD ALL GIFT RECEIVERS
    async _loadGiftReceivers() {
        const data = await fs.readFile(this.dataPath);

        return JSON.parse(data);
    }

    // CREATE GIFT RECEIVER
    async createGiftReceiver(giftReceiver) {
        const giftReceivers = await this._loadGiftReceivers();

        const newGiftReceiver = {
            ...giftReceiver,
            receiverID: crypto.randomBytes(16).toString("hex")
        };

        this._checkDuplicates(giftReceivers, newGiftReceiver);

        giftReceivers.push(newGiftReceiver);

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftReceivers)
        );

        return newGiftReceiver;
    }

    // UPDATE GIFT RECEIVER
    async updateGiftReceiver(newGiftReceiver) {
        const giftReceivers = await this._loadGiftReceivers();

        const index = giftReceivers.findIndex(
            receiver => receiver.receiverID === newGiftReceiver.receiverID
        );

        if (index < 0) {
            const error = new Error("Gift receiver not found");
            error.status = 404;
            throw error;
        }

        const existingGiftReceiver = giftReceivers[index];

        const updatedGiftReceiver = {
            ...existingGiftReceiver,
            ...newGiftReceiver
        };

        this._checkDuplicates(
            giftReceivers,
            updatedGiftReceiver
        );

        giftReceivers[index] = updatedGiftReceiver;

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftReceivers)
        );

        return updatedGiftReceiver;
    }

    // DELETE GIFT RECEIVER
    async deleteGiftReceiver(id) {
        const giftReceivers = await this._loadGiftReceivers();

        const index = giftReceivers.findIndex(
            receiver => receiver.receiverID === id
        );

        if (index < 0) {
            const error = new Error("Gift receiver not found");
            error.status = 404;
            throw error;
        }

        giftReceivers.splice(index, 1);

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftReceivers)
        );
    }

    // CHECK FOR DUPLICATES
    _checkDuplicates(giftReceivers, giftReceiver) {
        const duplicate = giftReceivers.some(receiver =>
            receiver.receiverID !== giftReceiver.receiverID &&
            giftReceiver.name.trim().toLowerCase() ===
            receiver.name.trim().toLowerCase() &&
            giftReceiver.birthdate === receiver.birthdate
        );

        if (duplicate) {
            const error = new Error(
                "Duplicate giftReceiver already exists"
            );
            error.status = 409;
            throw error;
        }
    }
}

module.exports = GiftReceivers;