var express = require('express');
var router = express.Router();
var db = require('../db');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/test', async function(req, res, next) {
  try {
    const [results] = await db.query('SELECT 1 + 1 AS value');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).send('DbError');
  }
});

module.exports = router;
