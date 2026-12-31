const {Router} = require("express")
const { createUser, helloWord, getAllUsers } = require("../controllers/user.controller")

const USER_ROUTER = Router()

USER_ROUTER.get("/", helloWord)
USER_ROUTER.post("/createUser", createUser)
USER_ROUTER.get("/getAllUsers", getAllUsers)

module.exports = USER_ROUTER