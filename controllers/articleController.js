const ArticleModel = require('../models/articleModel');

const articleController = {
    getAllArticles: (req, res) => {
        const filters = {
            categorie: req.query.categorie,
            auteur: req.query.auteur,
            date: req.query.date
        };
        ArticleModel.getAll(filters, (err, articles) => {
            if (err) {
                return res.status(500).json({ error: 'Erreur serveur interne lors de la récupération des articles' });
            }
            res.status(200).json(articles);
        });
    },

    searchArticles: (req, res) => {
        const queryStr = req.query.query;
        if (!queryStr) {
            return res.status(400).json({ error: 'Le paramètre de recherche query est requis' });
        }
        ArticleModel.search(queryStr, (err, articles) => {
            if (err) {
                return res.status(500).json({ error: 'Erreur serveur interne lors de la recherche' });
            }
            res.status(200).json(articles);
        });
    },

    getArticleById: (req, res) => {
        const id = req.params.id;
        ArticleModel.getById(id, (err, article) => {
            if (err) {
                return res.status(500).json({ error: "Erreur serveur interne lors de la récupération de l'article" });
            }
            if (!article) {
                return res.status(404).json({ error: 'Article non trouvé' });
            }
            res.status(200).json(article);
        });
    },

    createArticle: (req, res) => {
        const { titre, contenu, auteur, date, categorie, tags } = req.body;
        // Validation basique
        if (!titre || !contenu || !auteur) {
            return res.status(400).json({ error: 'Les champs titre, contenu et auteur sont obligatoires' });
        }
        const articleDate = date || new Date().toISOString().split('T')[0];

        const articleData = { titre, contenu, auteur, date: articleDate, categorie, tags };
        
        ArticleModel.create(articleData, (err, newId) => {
            if (err) {
                return res.status(500).json({ error: "Erreur serveur interne lors de la création de l'article" });
            }
            res.status(201).json({ message: 'Article créé avec succès', id: newId });
        });
    },

    updateArticle: (req, res) => {
        const id = req.params.id;
        const { titre, contenu, auteur, date, categorie, tags } = req.body;
        
        // Validation basique
        if (!titre || !contenu || !auteur) {
            return res.status(400).json({ error: 'Les champs titre, contenu et auteur sont obligatoires' });
        }

        // Vérifier d'abord si l'article existe
        ArticleModel.getById(id, (err, article) => {
            if (err) return res.status(500).json({ error: 'Erreur serveur' });
            if (!article) return res.status(404).json({ error: 'Article non trouvé' });

            const articleDate = date || article.date;
            const updatedData = { titre, contenu, auteur, date: articleDate, categorie, tags };

            ArticleModel.update(id, updatedData, (err, changes) => {
                if (err) {
                    return res.status(500).json({ error: "Erreur serveur interne lors de la modification de l'article" });
                }
                res.status(200).json({ message: 'Article modifié avec succès', id });
            });
        });
    },

    deleteArticle: (req, res) => {
        const id = req.params.id;
        
        ArticleModel.getById(id, (err, article) => {
            if (err) return res.status(500).json({ error: 'Erreur serveur' });
            if (!article) return res.status(404).json({ error: 'Article non trouvé' });

            ArticleModel.delete(id, (err, changes) => {
                if (err) {
                    return res.status(500).json({ error: "Erreur serveur interne lors de la suppression de l'article" });
                }
                res.status(200).json({ message: 'Article supprimé avec succès', id });
            });
        });
    }
};

module.exports = articleController;
