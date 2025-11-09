import { Router } from 'express';
import {
  getAnalyticsSummary,
  getLocationsByCountry,
  getRecentVisitors,
  getHeatmapData,
} from '../controllers/analyticsController';

const router = Router();

// GET - Analytics summary
router.get('/summary', getAnalyticsSummary);

// GET - Locations grouped by country
router.get('/by-country', getLocationsByCountry);

// GET - Recent visitors
router.get('/recent-visitors', getRecentVisitors);

// GET - Heatmap data for visualization
router.get('/heatmap', getHeatmapData);

export default router;
