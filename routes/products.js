var express = require('express');
var router = express.Router();

const ProductService = require('../services/product.service');

router.get('/', ProductService.getAll);

router.get('/search', ProductService.search);

router.get('/:id', ProductService.getOne);

router.post('/', ProductService.add);

router.put('/:id/specifications',
    ProductService.updateSpecifications);

module.exports = router;