var express = require('express');
var router = express.Router();

let books = [];

router.get('/', function (req, res) {
    res.render('index', { books });
});

router.post('/add', function (req, res) {
    const { title, author, status } = req.body;
    if (!title || !author) {
        return res.redirect('/');
    }
    const newBook = {
        id: Date.now(),
        title,
        author,
        status
    };
    books.push(newBook);
    res.redirect('/');
});

router.post('/delete', function (req, res) {
    const id = Number(req.body.id);
    books = books.filter(book => book.id !== id);
    res.redirect('/');
});

module.exports = router;