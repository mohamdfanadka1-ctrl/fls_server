const { create } = require("../modules/user.module")

const createProduct = (req, res) => {
    const {brand, info, price} = req.body

    PRODUCT_MODEL.create({brand ,info ,price}).then((response) =>{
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

module.exports ={
    create,
    createProduct,
}