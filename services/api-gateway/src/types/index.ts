export interface UserProfile {
  userId: string;
  interests: {
    gaming: Record<string, number>;
    categories: Record<string, number>;
    streamers: Record<string, number>;
  };
  demographics: {
    ageRange?: string;
    location: string;
    language: string;
    timezone: string;
  };
  behaviorPatterns: {
    activeHours: number[];
    sessionDuration: number;
    engagementRate: number;
  };
  segments: string[];
  lastActivity: number;
  adHistory: any[];
}

export interface MatchRequest {
  userId?: string;
  userProfile?: UserProfile;
  context?: Record<string, any>;
}

export interface MatchResponse {
  campaigns: Array<{
    id: string;
    name: string;
    score: number;
    reason: string;
  }>;
} 