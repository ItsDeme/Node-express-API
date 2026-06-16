const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema({
    warehouseName: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }
});

const productSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    warehouses: [warehouseSchema],

    specifications: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
},
{
    collection: 'products',
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);