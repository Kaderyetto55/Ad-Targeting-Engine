import { AdCampaign, UserProfile } from '../../../../shared/types';
import { CampaignRepository } from '../infra/CampaignRepository';
import logger from '../../../../shared/utils/logger';

interface MatchRequest {
  userId?: string;
  userProfile?: UserProfile;
  context?: any;
}

export class CampaignMatcher {
  static async match({ userId, userProfile, context }: MatchRequest) {
    let profile = userProfile;
    // TODO: Fetch user profile from user-profile-service if only userId is provided
    if (!profile) {
      throw new Error('User profile lookup not implemented');
    }
    const campaigns = await CampaignRepository.getActiveCampaigns();
    // Filter and score campaigns
    const eligible = campaigns
      .map((campaign) => {
        const reasons: string[] = [];
        let score = 0;
        // Demographics. If the campaign sets a limit and the user's value is
        // unknown, do not show the ad: "unknown" might mean under age.
        if (campaign.targeting.demographics) {
          if (campaign.targeting.demographics.ageRanges) {
            if (!profile.demographics.ageRange || !campaign.targeting.demographics.ageRanges.includes(profile.demographics.ageRange)) {
              reasons.push('age mismatch');
              return null;
            }
          }
          if (campaign.targeting.demographics.locations) {
            if (!campaign.targeting.demographics.locations.includes(profile.demographics.location)) {
              reasons.push('location mismatch');
              return null;
            }
          }
        }
        // Interests
        if (campaign.targeting.interests.length > 0) {
          const match = campaign.targeting.interests.some((interest) =>
            profile.interests.gaming[interest] > 0.2 ||
            profile.interests.categories[interest] > 0.2
          );
          if (!match) {
            reasons.push('interest mismatch');
            return null;
          } else {
            score += 1;
          }
        }
        // Geo
        if (campaign.targeting.geoLocations.length > 0) {
          if (!campaign.targeting.geoLocations.includes(profile.demographics.location)) {
            reasons.push('geo mismatch');
            return null;
          } else {
            score += 1;
          }
        }
        // Device
        if (campaign.targeting.deviceTypes.length > 0 && context?.deviceType) {
          if (!campaign.targeting.deviceTypes.includes(context.deviceType)) {
            reasons.push('device mismatch');
            return null;
          } else {
            score += 1;
          }
        }
        // Time
        if (campaign.targeting.timeScheduling.length > 0 && context?.hourOfDay !== undefined) {
          const inTime = campaign.targeting.timeScheduling.some((slot) =>
            slot.startHour <= context.hourOfDay && context.hourOfDay <= slot.endHour
          );
          if (!inTime) {
            reasons.push('time mismatch');
            return null;
          } else {
            score += 1;
          }
        }
        // Add bid amount to score
        score += campaign.budget.bidAmount;
        return { campaign, score, reasons };
      })
      .filter(Boolean)
      .sort((a, b) => (b!.score - a!.score));
    return {
      matches: eligible.map((e) => ({
        campaign: e!.campaign,
        score: e!.score,
        reasons: e!.reasons,
      })),
      count: eligible.length,
    };
  }
}
