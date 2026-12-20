const schema = {
    type: "object",
    properties: {
        name: {
            type: "string",
            minLength: 1,
            maxLength: 150
        },
        birthdate: {
            type: "string",
            format: "date"
        }
    },
    required: ["name", "birthdate"],
    additionalProperties: false
};

module.exports = schema;