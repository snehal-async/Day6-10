const destinationService = require('../services/destinationService');

async function getAllDestinations(req, res, next) {
  try {
    const result = await destinationService.getAllDestinations(req.validatedQuery);
    res.status(200).json({
      success: true,
      message: 'Destinations fetched successfully.',
      data: result.data,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
}

async function getDestinationById(req, res, next) {
  try {
    const data = await destinationService.getDestinationById(req.destinationId);
    res.status(200).json({
      success: true,
      message: 'Destination fetched successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function createDestination(req, res, next) {
  try {
    const data = await destinationService.createDestination(req.validatedBody);
    res.status(201).json({
      success: true,
      message: 'Destination created successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function replaceDestination(req, res, next) {
  try {
    const data = await destinationService.replaceDestination(
      req.destinationId,
      req.validatedBody
    );
    res.status(200).json({
      success: true,
      message: 'Destination replaced successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function updateDestination(req, res, next) {
  try {
    const data = await destinationService.updateDestination(
      req.destinationId,
      req.validatedBody
    );
    res.status(200).json({
      success: true,
      message: 'Destination updated successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteDestination(req, res, next) {
  try {
    await destinationService.deleteDestination(req.destinationId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllDestinations,
  getDestinationById,
  createDestination,
  replaceDestination,
  updateDestination,
  deleteDestination,
};
