const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        required: true
    },

    total: {
        type: Number,
        default: 0
    },

    items: [{
        type: String
    }],

    totalAmount: {
        type: Number,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }
},
{
    collection: 'orders',
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);