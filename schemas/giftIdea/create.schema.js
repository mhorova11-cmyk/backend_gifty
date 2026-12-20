const schema = {
    type: "object",
    properties: {
        name: {
            type: "string",
            minLength: 1,
            maxLength: 150
        },
        price: {
            type: "number",
            minimum: 0,
            multipleOf: 0.01
        },
        status: {
            type: "string",
            enum: ["Idea", "In Progress", "Ready", "Gifted"]
        },
        link: {
            type: "string",
            format: "uri"
        },
        receiverID: {
            type: "string",
            pattern: "^[a-f0-9]{32}$"
        }
    },
    required: ["name", "status", "receiverID"],
    additionalProperties: false
}

module.exports = schema