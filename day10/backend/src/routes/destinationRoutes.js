const express = require('express');
const destinationController = require('../controllers/destinationController');
const {
  validateDestinationId,
  validateDestinationBody,
  validateDestinationPatchBody,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(destinationController.getAllDestinations)
  .post(validateDestinationBody, destinationController.createDestination);

router
  .route('/:id')
  .get(validateDestinationId, destinationController.getDestinationById)
  .put(
    validateDestinationId,
    validateDestinationBody,
    destinationController.replaceDestination
  )
  .patch(
    validateDestinationId,
    validateDestinationPatchBody,
    destinationController.updateDestination
  )
  .delete(validateDestinationId, destinationController.deleteDestination);

module.exports = router;
