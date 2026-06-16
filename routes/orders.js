var express = require('express');
var router = express.Router();

const OrderService = require('../services/order.service');

router.get(
    '/count-by-status',
    OrderService.countByStatus
);

router.get(
    '/top-spenders',
    OrderService.topSpenders
);

module.exports = router;