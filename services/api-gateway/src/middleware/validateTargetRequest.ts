import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const userProfileSchema = z.object({
  userId: z.string(),
  interests: z.object({
    gaming: z.record(z.number()),
    categories: z.record(z.number()),
    streamers: z.record(z.number()),
  }),
  demographics: z.object({
    ageRange: z.string().optional(),
    location: z.string(),
    language: z.string(),
    timezone: z.string(),
  }),
  behaviorPatterns: z.object({
    activeHours: z.array(z.number()),
    sessionDuration: z.number(),
    engagementRate: z.number(),
  }),
  segments: z.array(z.string()),
  lastActivity: z.number(),
  adHistory: z.array(z.any()),
});

const targetRequestSchema = z.object({
  userId: z.string().optional(),
  userProfile: userProfileSchema.optional(),
  context: z.record(z.any()).optional(),
}).refine((data) => data.userId || data.userProfile, {
  message: 'Either userId or userProfile is required',
});

export function validateTargetRequest(req: Request, res: Response, next: NextFunction) {
  const result = targetRequestSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: 'Invalid request', details: result.error.errors });
  }
  next();
} 