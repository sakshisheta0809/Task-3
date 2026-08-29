const USER = require('../model/auth')

exports.viewData = async (req, res) => {
    try {
        const { category, minPrice, maxPrice } = req.query

        const filter = {}

        if (category) {
            filter.category = category
        }

        if (minPrice || maxPrice) {
            filter.price = {}

            if (minPrice) {
                filter.price.$gte = Number(minPrice)
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice)
            }
        }

        const allData = await USER.find(filter)

        res.status(200).json({
            status: 'success',
            message: "Data fetch success",
            data: allData
        })

    } catch (error) {
        res.status(500).json({
            status: 'fail',
            message: error.message
        })
    }
}

exports.viewSingleData = async (req, res) => {
    try {
        const id = req.params.id

        const allData = await USER.find()
        const data = await USER.findById(id)

        if (!data) {
            return res.status(404).json({
                status: "fail",
                message: "user not found"
            })
        }

        res.status(200).json({
            status: "success",
            message: "Data fetch success",
            data: data
        })

    } catch (error) {
        console.log("ERROR:", error)

        res.status(500).json({
            status: "fail",
            message: error.message
        })
    }
}

exports.createData = async (req, res) => {
    try {
        const { price, stock, name, category } = req.body

        if (name == '') {
            return res.status(400).json({
                status: "fail",
                message: "Name is required."
            });
        }

        if (category == '') {
            return res.status(400).json({
                status: "fail",
                message: "Category is required."
            });
        }

        if (price <= 0) {
            return res.status(400).json({
                status: "fail",
                message: "Price must be greater than 0"
            });
        }

        if (stock < 0) {
            return res.status(400).json({
                status: "fail",
                message: "Stock cannot be negative"
            });
        }

        const data = req.body
        const userData = await USER.create(data)

        res.status(201).json({
            status: 'Success',
            message: "Data create Success",
            data: userData,
        })
    }
    catch (error) {
        res.status(404).json({
            status: 'Fail',
            message: error.message
        })
    }
}

exports.editData = async (req, res) => {
    try {
        const id = req.params.id
        const data = req.body

        const edit = await USER.findByIdAndUpdate(id, data, { new: true })
        res.status(200).json({
            status: 'success',
            message: "Data update success",
            data: edit
        })
    }
    catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}

exports.deleteData = async (req, res) => {
    try {
        const id = req.params.id
        await USER.findByIdAndDelete(id)
        res.status(200).json({
            status: 'success',
            message: "Data delete success",

        })
    }
    catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}