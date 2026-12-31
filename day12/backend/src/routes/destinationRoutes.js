const express = require('express');
const destinationController = require('../controllers/destinationController');
const { authenticate, authorize } = require('../middleware/authMiddleware');
const {
  validateDestinationId,
  validateDestinationQuery,
  validateDestinationBody,
  validateDestinationPatchBody,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router
  .route('/')
  .get(validateDestinationQuery, destinationController.getAllDestinations)
  .post(
    authenticate,
    validateDestinationBody,
    destinationController.createDestination
  );

router
  .route('/:id')
  .get(validateDestinationId, destinationController.getDestinationById)
  .put(
    authenticate,
    validateDestinationId,
    validateDestinationBody,
    destinationController.replaceDestination
  )
  .patch(
    authenticate,
    validateDestinationId,
    validateDestinationPatchBody,
    destinationController.updateDestination
  )
  .delete(
    authenticate,
    authorize('admin'),
    validateDestinationId,
    destinationController.deleteDestination
  );

module.exports = router;
