const express = require('express');
const defaultController = require('../controllers/defaultController/defaultController');
const abboutController = require('../controllers/aboutController/aboutController');
const contactController = require('../controllers/contactController/contactController');
const serverController = require('../controllers/serverController/serverController');
const onepageimageController = require('../controllers/onepageimageController/onepageimageController');
const onepageslideController = require('../controllers/onepageslideController/onepageslideController');

const router = express.Router();

router.get('/', defaultController);

router.get('/about', abboutController);

router.get('/contact', contactController);

router.get('/service', serverController);

router.get('/one-page-slide', onepageslideController);

router.get('/one-page-image', onepageimageController);

module.exports = router;
