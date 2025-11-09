import { Router } from 'express';
import {
  createLocation,
  getLocations,
  getLocationsByDevice,
  deleteOldLocations,
} from '../controllers/locationController';

const router = Router();

// POST - Create new location entry
router.post('/', createLocation);

// GET - Get all locations (with pagination)
router.get('/', getLocations);

// GET - Get locations by device ID
router.get('/device/:deviceId', getLocationsByDevice);

// DELETE - Clean up old locations
router.delete('/cleanup', deleteOldLocations);

export default router;
