import { Request, Response, NextFunction } from 'express';
import Location from '../models/Location';

/**
 * Get analytics summary
 */
export const getAnalyticsSummary = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const totalLocations = await Location.countDocuments();
    const uniqueDevices = await Location.distinct('deviceInfo.deviceId');

    const last24Hours = new Date();
    last24Hours.setHours(last24Hours.getHours() - 24);

    const recentLocations = await Location.countDocuments({
      timestamp: { $gte: last24Hours },
    });

    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);

    const weeklyLocations = await Location.countDocuments({
      timestamp: { $gte: last7Days },
    });

    res.json({
      success: true,
      data: {
        totalLocations,
        uniqueDevices: uniqueDevices.length,
        last24Hours: recentLocations,
        last7Days: weeklyLocations,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get locations grouped by country
 */
export const getLocationsByCountry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const countryData = await Location.aggregate([
      {
        $group: {
          _id: '$address.country',
          count: { $sum: 1 },
          devices: { $addToSet: '$deviceInfo.deviceId' },
        },
      },
      {
        $project: {
          country: '$_id',
          count: 1,
          uniqueDevices: { $size: '$devices' },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: countryData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recent visitors
 */
export const getRecentVisitors = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 20;

    const recentVisitors = await Location.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$deviceInfo.deviceId',
          lastSeen: { $first: '$timestamp' },
          location: {
            $first: {
              latitude: '$latitude',
              longitude: '$longitude',
            },
          },
          deviceInfo: { $first: '$deviceInfo' },
          address: { $first: '$address' },
        },
      },
      { $sort: { lastSeen: -1 } },
      { $limit: limit },
    ]);

    res.json({
      success: true,
      data: recentVisitors,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get heatmap data for map visualization
 */
export const getHeatmapData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const heatmapData = await Location.find({
      timestamp: { $gte: cutoffDate },
    })
      .select('latitude longitude timestamp deviceInfo.deviceId')
      .sort({ timestamp: -1 });

    // Group by approximate location (rounded to reduce data points)
    const groupedData = heatmapData.reduce((acc: any, location) => {
      const lat = Math.round(location.latitude * 100) / 100;
      const lng = Math.round(location.longitude * 100) / 100;
      const key = `${lat},${lng}`;

      if (!acc[key]) {
        acc[key] = {
          latitude: lat,
          longitude: lng,
          count: 0,
          devices: new Set(),
        };
      }

      acc[key].count++;
      acc[key].devices.add(location.deviceInfo.deviceId);

      return acc;
    }, {});

    const heatmapPoints = Object.values(groupedData).map((point: any) => ({
      latitude: point.latitude,
      longitude: point.longitude,
      count: point.count,
      uniqueDevices: point.devices.size,
    }));

    res.json({
      success: true,
      data: heatmapPoints,
      total: heatmapPoints.length,
    });
  } catch (error) {
    next(error);
  }
};
