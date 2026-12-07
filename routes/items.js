const express = require('express');
const router = express.Router();
const Item = require('../models/item');
const requireAuth = require('../config/requireAuth'); //auth line

//will show the edit form for one item(protected)
router.get('/edit/:id', requireAuth, function (req, res, next) {//id in the URL becomes available here
  Item.findById(req.params.id)//mongoose method to find one document by its _id.
    .then(function (item) {//same pattern from the other routes(routes/index), if there is an error, we pass it to the next middleware.
      if (!item) {
        return res.redirect('/');
      }
      res.render('edit', { title: 'Edit Item', item: item });
    })
    .catch(function (err) {//same pattern from the other routes(routes/index), if there is an error, we pass it to the next middleware.
      next(err);
    });
});

// route for save the edited item(protected)
router.post('/edit/:id', requireAuth, function (req, res, next) {
  Item.findByIdAndUpdate(req.params.id, { //updates the document and saves it.
    itemName: req.body.itemName,
    description: req.body.description,
    status: req.body.status,
    location: req.body.location,
    contact: req.body.contact
  })
    .then(function () {
      res.redirect('/');
    })
    .catch(function (err) {
      next(err);
    });
});

//deletes an item(protected)
router.post('/delete/:id', requireAuth, function (req, res, next) {
  Item.findByIdAndDelete(req.params.id)//removes the document.
    .then(function () {
      res.redirect('/');
    })
    .catch(function (err) {
      next(err);
    });
});

module.exports = router;