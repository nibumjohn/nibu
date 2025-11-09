import { Request, Response, NextFunction } from 'express';
import Location from '../models/Location';

/**
 * Create a new location entry
 */
export const createLocation = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      latitude,
      longitude,
      accuracy,
      altitude,
      speed,
      timestamp,
      deviceInfo,
    } = req.body;

    // Validation
    if (!latitude || !longitude || !deviceInfo?.deviceId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: latitude, longitude, deviceInfo.deviceId',
      });
    }

    // Create location entry
    const location = await Location.create({
      latitude,
      longitude,
      accuracy,
      altitude,
      speed,
      timestamp: timestamp || new Date(),
      deviceInfo,
    });

    res.status(201).json({
      success: true,
      data: location,
      message: 'Location saved successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all locations with pagination
 */
export const getLocations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = (page - 1) * limit;

    const locations = await Location.find()
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Location.countDocuments();

    res.json({
      success: true,
      data: locations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get locations by device ID
 */
export const getLocationsByDevice = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { deviceId } = req.params;
    const limit = parseInt(req.query.limit as string) || 100;

    const locations = await Location.find({
      'deviceInfo.deviceId': deviceId,
    })
      .sort({ timestamp: -1 })
      .limit(limit);

    res.json({
      success: true,
      data: locations,
      count: locations.length,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete locations older than specified days
 */
export const deleteOldLocations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const days = parseInt(req.query.days as string) || 365;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const result = await Location.deleteMany({
      timestamp: { $lt: cutoffDate },
    });

    res.json({
      success: true,
      message: `Deleted ${result.deletedCount} old location entries`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};
