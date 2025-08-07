// UserEvent interface
export interface UserEvent {
  userId: string;
  sessionId: string;
  eventType: 'stream_view' | 'ad_click' | 'channel_follow' | 'chat_message';
  streamMetadata: {
    category: string;
    gameTitle?: string;
    streamerId: string;
    viewerCount: number;
  };
  timestamp: number;
  geoLocation: string;
  deviceInfo: {
    type: 'mobile' | 'desktop' | 'tv';
    os: string;
    browser?: string;
  };
}

// UserProfile interface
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
  adHistory: AdInteraction[];
}

// AdInteraction interface
export interface AdInteraction {
  adId: string;
  campaignId: string;
  impressionTime: number;
  clickTime?: number;
  conversionTime?: number;
}

// AdCampaign interface
export interface AdCampaign {
  id: string;
  name: string;
  advertiser: string;
  creative: {
    imageUrl: string;
    videoUrl?: string;
    ctaText: string;
    landingPageUrl: string;
  };
  targeting: {
    demographics: TargetingCriteria;
    interests: string[];
    geoLocations: string[];
    deviceTypes: DeviceType[];
    timeScheduling: TimeSlot[];
  };
  budget: {
    daily: number;
    total: number;
    bidAmount: number;
  };
  performance: CampaignMetrics;
  status: 'active' | 'paused' | 'completed';
}

// Supporting types
export interface TargetingCriteria {
  ageRanges?: string[];
  locations?: string[];
  languages?: string[];
  timezones?: string[];
}

export type DeviceType = 'mobile' | 'desktop' | 'tv';

export interface TimeSlot {
  dayOfWeek: number; // 0 (Sunday) - 6 (Saturday)
  startHour: number; // 0-23
  endHour: number;   // 0-23
}

export interface CampaignMetrics {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
} 