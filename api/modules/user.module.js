const {Schema, model} = require("mongoose")

const USER_SCHEMA = new Schema({
    userName: String,
    email: String,
    password: String,
    bd: String,
})

const USER_MODEL
 = model("user", USER_SCHEMA)

module.exports = USER_MODEL