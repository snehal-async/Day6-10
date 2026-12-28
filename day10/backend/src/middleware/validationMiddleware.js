const {
  parsePositiveInt,
  validateCreateOrReplaceDestination,
  validatePatchDestination,
} = require('../validators/destinationValidator');

function validateDestinationId(req, res, next) {
  try {
    req.destinationId = parsePositiveInt(req.params.id, 'id');
    next();
  } catch (error) {
    next(error);
  }
}

function validateDestinationBody(req, res, next) {
  try {
    req.validatedBody = validateCreateOrReplaceDestination(req.body);
    next();
  } catch (error) {
    next(error);
  }
}

function validateDestinationPatchBody(req, res, next) {
  try {
    req.validatedBody = validatePatchDestination(req.body);
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  validateDestinationId,
  validateDestinationBody,
  validateDestinationPatchBody,
};
