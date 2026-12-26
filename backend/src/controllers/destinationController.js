const destinationService = require('../services/destinationService');

function getAllDestinations(req, res) {
  const data = destinationService.getAllDestinations();
  res.status(200).json({
    success: true,
    count: data.length,
    data,
  });
}

function getDestinationById(req, res) {
  const data = destinationService.getDestinationById(req.params.id);
  res.status(200).json({
    success: true,
    data,
  });
}

function createDestination(req, res) {
  const data = destinationService.createDestination(req.body);
  res.status(201).json({
    success: true,
    message: 'Destination created successfully.',
    data,
  });
}

function replaceDestination(req, res) {
  const data = destinationService.replaceDestination(req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Destination replaced successfully.',
    data,
  });
}

function updateDestination(req, res) {
  const data = destinationService.updateDestination(req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Destination updated successfully.',
    data,
  });
}

function deleteDestination(req, res) {
  destinationService.deleteDestination(req.params.id);
  res.status(204).send();
}

module.exports = {
  getAllDestinations,
  getDestinationById,
  createDestination,
  replaceDestination,
  updateDestination,
  deleteDestination,
};
