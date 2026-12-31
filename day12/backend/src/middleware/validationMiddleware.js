const {
  parsePositiveInt,
  validatePaginationQuery,
  validateCreateOrReplaceDestination,
  validatePatchDestination,
} = require('../validators/destinationValidator');
const { validateRegister, validateLogin } = require('../validators/authValidator');

function validateDestinationId(req, res, next) {
  try {
    req.destinationId = parsePositiveInt(req.params.id, 'id');
    next();
  } catch (error) {
    next(error);
  }
}

function validateDestinationQuery(req, res, next) {
  try {
    req.validatedQuery = validatePaginationQuery(req.query);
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

function validateRegisterBody(req, res, next) {
  try {
    req.validatedBody = validateRegister(req.body);
    next();
  } catch (error) {
    next(error);
  }
}

function validateLoginBody(req, res, next) {
  try {
    req.validatedBody = validateLogin(req.body);
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  validateDestinationId,
  validateDestinationQuery,
  validateDestinationBody,
  validateDestinationPatchBody,
  validateRegisterBody,
  validateLoginBody,
};
