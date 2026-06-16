const ProductModel = require('../models/product');

module.exports = {

    getAll: async (req, res) => {
        try {
            const products = await ProductModel.find({}).lean();
            res.json(products);
        } catch (error) {
            res.status(500).json(error);
        }
    },

    getOne: async (req, res) => {
        try {
            const product = await ProductModel.findById(req.params.id);
            res.json(product);
        } catch (error) {
            res.status(500).json(error);
        }
    },

    add: async (req, res) => {
        try {
            const saved = await new ProductModel(req.body).save();
            res.json(saved);
        } catch (error) {
            res.status(500).json(error);
        }
    },

    updateSpecifications: async (req, res) => {
        try {

            const updated = await ProductModel.findByIdAndUpdate(
                req.params.id,
                {
                    $set: {
                        specifications: req.body.specifications
                    }
                },
                {
                    new: true
                }
            );

            res.json(updated);

        } catch (error) {
            res.status(500).json(error);
        }
    },

    search: async (req, res) => {

        try {

            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;

            const skip = (page - 1) * limit;

            const title = req.query.title || '';

            const filter = {};

            if (title) {
                filter.title = {
                    $regex: title,
                    $options: 'i'
                };
            }

            const products = await ProductModel.find(filter)
                .skip(skip)
                .limit(limit);

            const total = await ProductModel.countDocuments(filter);

            res.json({
                page,
                limit,
                total,
                products
            });

        } catch (error) {
            res.status(500).json(error);
        }
    }
};