const OrderModel = require('../models/order');

module.exports = {

    countByStatus: async (req, res) => {
        try {

            const result = await OrderModel.aggregate([
                {
                    $group: {
                        _id: '$status',
                        count: {
                            $sum: 1
                        }
                    }
                }
            ]);

            res.json(result);

        } catch (error) {
            res.status(500).json(error);
        }
    },

    topSpenders: async (req, res) => {

        try {

            const result = await OrderModel.aggregate([

                {
                    $group: {
                        _id: '$userId',
                        totalSpent: {
                            $sum: '$totalAmount'
                        }
                    }
                },

                {
                    $sort: {
                        totalSpent: -1
                    }
                },

                {
                    $limit: 5
                }

            ]);

            res.json(result);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: error.message
            });
        }
    }
};