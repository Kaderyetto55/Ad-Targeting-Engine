import { UserEvent, UserProfile } from '../../../../shared/types';
import { UserProfileRepository } from '../infra/UserProfileRepository';

function decayScore(score: number, decay = 0.95): number {
  return Math.max(0, Math.min(1, score * decay));
}

function boostScore(score: number, amount = 0.1): number {
  return Math.max(0, Math.min(1, score + amount));
}

export class UserProfileService {
  static async processUserEvent(event: UserEvent): Promise<UserProfile> {
    let profile = await UserProfileRepository.getUserProfile(event.userId);
    const now = Date.now();
    if (!profile) {
      profile = {
        userId: event.userId,
        interests: { gaming: {}, categories: {}, streamers: {} },
        demographics: { location: '', language: '', timezone: '' },
        behaviorPatterns: { activeHours: [], sessionDuration: 0, engagementRate: 0 },
        segments: [],
        lastActivity: now,
        adHistory: [],
      };
    }
    // Decay all interests
    for (const game in profile.interests.gaming) {
      profile.interests.gaming[game] = decayScore(profile.interests.gaming[game]);
    }
    for (const cat in profile.interests.categories) {
      profile.interests.categories[cat] = decayScore(profile.interests.categories[cat]);
    }
    for (const streamer in profile.interests.streamers) {
      profile.interests.streamers[streamer] = decayScore(profile.interests.streamers[streamer]);
    }
    // Update based on event type
    switch (event.eventType) {
      case 'stream_view':
        if (event.streamMetadata.gameTitle) {
          profile.interests.gaming[event.streamMetadata.gameTitle] = boostScore(
            profile.interests.gaming[event.streamMetadata.gameTitle] || 0
          );
        }
        profile.interests.categories[event.streamMetadata.category] = boostScore(
          profile.interests.categories[event.streamMetadata.category] || 0
        );
        profile.interests.streamers[event.streamMetadata.streamerId] = boostScore(
          profile.interests.streamers[event.streamMetadata.streamerId] || 0
        );
        // Update active hours
        const date = new Date(event.timestamp);
        const hour = date.getUTCHours();
        if (!profile.behaviorPatterns.activeHours.includes(hour)) {
          profile.behaviorPatterns.activeHours.push(hour);
        }
        break;
      case 'ad_click':
        profile.behaviorPatterns.engagementRate = Math.min(1, profile.behaviorPatterns.engagementRate + 0.05);
        break;
      case 'channel_follow':
        profile.interests.streamers[event.streamMetadata.streamerId] = boostScore(
          profile.interests.streamers[event.streamMetadata.streamerId] || 0, 0.2
        );
        profile.interests.categories[event.streamMetadata.category] = boostScore(
          profile.interests.categories[event.streamMetadata.category] || 0, 0.1
        );
        break;
      case 'chat_message':
        profile.behaviorPatterns.engagementRate = Math.min(1, profile.behaviorPatterns.engagementRate + 0.01);
        break;
    }
    // Update last activity
    profile.lastActivity = now;
    // TODO: Update sessionDuration, segments, adHistory as needed
    await UserProfileRepository.saveUserProfile(profile);
    return profile;
  }
} 