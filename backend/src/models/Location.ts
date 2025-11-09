import mongoose, { Schema, Document } from 'mongoose';

export interface ILocation extends Document {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  speed?: number;
  timestamp: Date;
  deviceInfo: {
    deviceId: string;
    deviceName?: string;
    platform?: string;
    appVersion?: string;
  };
  address?: {
    city?: string;
    country?: string;
    countryCode?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const LocationSchema: Schema = new Schema(
  {
    latitude: {
      type: Number,
      required: true,
      min: -90,
      max: 90,
    },
    longitude: {
      type: Number,
      required: true,
      min: -180,
      max: 180,
    },
    accuracy: {
      type: Number,
      min: 0,
    },
    altitude: {
      type: Number,
    },
    speed: {
      type: Number,
      min: 0,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
    deviceInfo: {
      deviceId: {
        type: String,
        required: true,
        index: true,
      },
      deviceName: String,
      platform: {
        type: String,
        enum: ['ios', 'android', 'web', 'unknown'],
      },
      appVersion: String,
    },
    address: {
      city: String,
      country: String,
      countryCode: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
LocationSchema.index({ timestamp: -1 });
LocationSchema.index({ 'deviceInfo.deviceId': 1, timestamp: -1 });
LocationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 }); // Auto-delete after 1 year

export default mongoose.model<ILocation>('Location', LocationSchema);
