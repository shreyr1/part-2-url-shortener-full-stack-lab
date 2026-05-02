const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');


router.post('/shortUrl', urlController.createShortUrl);
router.get('/:shortId', urlController.redirectToLongUrl);
router.patch('/:shortId', urlController.updateUrl);

module.exports = router;
