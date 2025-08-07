import { UserProfile } from '../types';
import { UserProfileClient } from '../infra/UserProfileClient';
import { TargetingEngineClient } from '../infra/TargetingEngineClient';

interface TargetRequest {
  userId?: string;
  userProfile?: UserProfile;
  context?: Record<string, any>;
}

export class TargetingOrchestrator {
  static async target(request: TargetRequest) {
    let userProfile = request.userProfile;

    // If no userProfile provided but userId is, fetch it
    if (!userProfile && request.userId) {
      userProfile = await UserProfileClient.getUserProfile(request.userId) || undefined;
    }

    if (!userProfile) {
      throw new Error('No user profile available for targeting');
    }

    // Call targeting engine
    const result = await TargetingEngineClient.match({
      userProfile,
      context: request.context,
    });

    return result;
  }
} 