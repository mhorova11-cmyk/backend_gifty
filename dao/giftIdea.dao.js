const path = require("path");
const fs = require("fs/promises");
const crypto = require("crypto");

const DEFAULT_DATA_PATH = path.join(
    __dirname, "../Data", "giftIdeas.json"
);

class giftIdeaDao {

    constructor(dataPath) {
        this.dataPath = dataPath
            ? dataPath
            : DEFAULT_DATA_PATH;
    }

    // GET GIFT IDEA BY ID
    async getGiftIdea(id) {
        const giftIdeas = await this._loadGiftIdeas();

        return giftIdeas.find(giftIdea => giftIdea.id === id);
    }

    // LIST ALL GIFT IDEAS
    async listGiftIdea() {
        const giftIdeas = await this._loadGiftIdeas();

        return giftIdeas;
    }

    // LOAD ALL GIFT IDEAS
    async _loadGiftIdeas() {
        const data = await fs.readFile(this.dataPath);

        return JSON.parse(data);
    }

    // CREATE GIFT IDEA
    async createGiftIdea(giftIdea) {
        const giftIdeas = await this._loadGiftIdeas();

        const newGiftIdea = {
            ...giftIdea,
            id: crypto.randomBytes(16).toString("hex")
        };

        this._checkDuplicates(giftIdeas, newGiftIdea);

        giftIdeas.push(newGiftIdea);

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftIdeas)
        );

        return newGiftIdea;
    }

    // UPDATE GIFT IDEA
    async updateGiftIdea(newGiftIdea) {
        const giftIdeas = await this._loadGiftIdeas();

        const index = giftIdeas.findIndex(
            giftIdea => giftIdea.id === newGiftIdea.id
        );

        if (index < 0) {
            const error = new Error("Gift Idea not found");
            error.status = 404;
            throw error;
        }

        const existingGiftIdea = giftIdeas[index];

        const updatedGift = {
            ...existingGiftIdea,
            ...newGiftIdea
        };

        this._checkDuplicates(giftIdeas, updatedGift);

        giftIdeas[index] = updatedGift;

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftIdeas)
        );

        return updatedGift;
    }

    // DELETE GIFT IDEA
    async deleteGiftIdea(id) {
        const giftIdeas = await this._loadGiftIdeas();

        const index = giftIdeas.findIndex(
            giftIdea => giftIdea.id === id
        );

        if (index < 0) {
            const error = new Error("Gift Idea not found");
            error.status = 404;
            throw error;
        }

        giftIdeas.splice(index, 1);

        await fs.writeFile(
            this.dataPath,
            JSON.stringify(giftIdeas)
        );
    }

    // LIST GIFT IDEAS BY RECEIVER
    async listByReceiverId(id) {
        const giftIdeas = await this._loadGiftIdeas();

        return giftIdeas.filter(
            giftIdea => giftIdea.receiverID === id
        );
    }

    // CHECK FOR DUPLICATES
    _checkDuplicates(giftIdeas, giftIdea) {
        const duplicate = giftIdeas.some(idea =>
            idea.id !== giftIdea.id &&
            idea.receiverID === giftIdea.receiverID &&
            idea.name === giftIdea.name &&
            idea.price === giftIdea.price
        );

        if (duplicate) {
            const error = new Error("Duplicate giftIdea");
            error.status = 409;
            throw error;
        }
    }
}

module.exports = giftIdeaDao;