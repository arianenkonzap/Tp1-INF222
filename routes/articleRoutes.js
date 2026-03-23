const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// L'ordre est important, /search doit être avant /:id pour éviter qu'Express prenne 'search' comme un ID.
router.get('/search', articleController.searchArticles);
router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);
router.post('/', articleController.createArticle);
router.put('/:id', articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

module.exports = router;
