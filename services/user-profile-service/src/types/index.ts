export interface UserEvent {
  userId: string;
  sessionId: string;
  eventType: string;
  streamMetadata: {
    category: string;
    gameTitle?: string;
    streamerId: string;
    viewerCount: number;
  };
  timestamp: number;
  geoLocation: string;
  deviceInfo: {
    type: string;
    os: string;
  };
}

export interface UserProfile {
  userId: string;
  interests: {
    gaming: Record<string, number>;
    categories: Record<string, number>;
    streamers: Record<string, number>;
  };
  demographics: {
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