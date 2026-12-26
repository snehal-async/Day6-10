import {
  getAllDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
} from '../services/destination.service.js';

export function listDestinations(req, res, next) {
  try {
    const { region, search } = req.query;
    const data = getAllDestinations({ region, search });

    return res.status(200).json({
      success: true,
      message: 'Destinations fetched successfully',
      count: data.length,
      data,
    });
  } catch (error) {
    return next(error);
  }
}

export function getDestination(req, res, next) {
  try {
    const destination = getDestinationById(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Destination fetched successfully',
      data: destination,
    });
  } catch (error) {
    return next(error);
  }
}

export function addDestination(req, res, next) {
  try {
    const created = createDestination(req.body);

    return res.status(201).json({
      success: true,
      message: 'Destination created successfully',
      data: created,
    });
  } catch (error) {
    return next(error);
  }
}

export function modifyDestination(req, res, next) {
  try {
    const updated = updateDestination(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: 'Destination updated successfully',
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
}

export function removeDestination(req, res, next) {
  try {
    const removed = deleteDestination(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Destination deleted successfully',
      data: removed,
    });
  } catch (error) {
    return next(error);
  }
}
