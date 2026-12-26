const destinationService = require('../services/destinationService');

function getAllDestinations(req, res) {
  const data = destinationService.getAllDestinations();
  res.status(200).json({
    success: true,
    count: data.length,
    data,
  });
}

function getDestinationById(req, res, next) {
  try {
    const data = destinationService.getDestinationById(req.params.id);
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
}

function createDestination(req, res, next) {
  try {
    const data = destinationService.createDestination(req.body);
    res.status(201).json({
      success: true,
      message: 'Destination created successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

function replaceDestination(req, res, next) {
  try {
    const data = destinationService.replaceDestination(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Destination replaced successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

function updateDestination(req, res, next) {
  try {
    const data = destinationService.updateDestination(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Destination updated successfully.',
      data,
    });
  } catch (error) {
    next(error);
  }
}

function deleteDestination(req, res, next) {
  try {
    destinationService.deleteDestination(req.params.id);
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
