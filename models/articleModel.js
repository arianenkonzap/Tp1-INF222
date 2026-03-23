const db = require('./db');

const ArticleModel = {
    getAll: (filters, callback) => {
        let query = 'SELECT * FROM articles WHERE 1=1';
        let params = [];
        
        if (filters.categorie) {
            query += ' AND categorie = ?';
            params.push(filters.categorie);
        }
        if (filters.auteur) {
            query += ' AND auteur = ?';
            params.push(filters.auteur);
        }
        if (filters.date) {
            query += ' AND date = ?';
            params.push(filters.date);
        }
        
        db.all(query, params, (err, rows) => {
            callback(err, rows);
        });
    },

    getById: (id, callback) => {
        db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
            callback(err, row);
        });
    },

    search: (queryStr, callback) => {
        const sql = `SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?`;
        const likeQuery = `%${queryStr}%`;
        db.all(sql, [likeQuery, likeQuery], (err, rows) => {
            callback(err, rows);
        });
    },

    create: (data, callback) => {
        const sql = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)`;
        const params = [data.titre, data.contenu, data.auteur, data.date, data.categorie, data.tags];
        
        db.run(sql, params, function(err) {
            callback(err, this ? this.lastID : null);
        });
    },

    update: (id, data, callback) => {
        const sql = `UPDATE articles SET titre = ?, contenu = ?, auteur = ?, date = ?, categorie = ?, tags = ? WHERE id = ?`;
        const params = [data.titre, data.contenu, data.auteur, data.date, data.categorie, data.tags, id];
        
        db.run(sql, params, function(err) {
            callback(err, this ? this.changes : 0);
        });
    },

    delete: (id, callback) => {
        db.run('DELETE FROM articles WHERE id = ?', [id], function(err) {
            callback(err, this ? this.changes : 0);
        });
    }
};

module.exports = ArticleModel;
