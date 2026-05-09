const articles = require("../models/articleModel");

exports.getArticles = (req, res) => {
  res.json(articles);
};