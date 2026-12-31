
const USER_MODEL = require("../modules/user.module")

const helloWord = (req, res) => {
    res.status(200).json({
    name:"elcrc"
  })
}

const getAllUsers = (req, res) => {

    USER_MODEL.find().then((response) =>{
        res.status(200).json({
            message: response,
            error: false
        })
    }).catch((e) =>{
        res.status(500).json({
            message: e,
            error: true,
        })
    })
}

const createUser = (req, res) => {
    const {userName, email, password, bd} = req.body

    USER_MODEL.create({userName, email, password, bd}).then((response) =>{
        res.status(200).json({
            message: response,
            error: false
        })
    }).catch((e) =>{
        res.status(500).json({
            message: e,
            error: true,
        })
    })
}

module.exports = {
    createUser,
    helloWord,
    getAllUsers
}

