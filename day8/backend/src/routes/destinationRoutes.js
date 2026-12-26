const express = require('express');
const destinationController = require('../controllers/destinationController');

const router = express.Router();

router
  .route('/')
  .get(destinationController.getAllDestinations)
  .post(destinationController.createDestination);

router
  .route('/:id')
  .get(destinationController.getDestinationById)
  .put(destinationController.replaceDestination)
  .patch(destinationController.updateDestination)
  .delete(destinationController.deleteDestination);

module.exports = router;
