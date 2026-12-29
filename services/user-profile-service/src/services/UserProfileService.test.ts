// The profile store is replaced with a stand-in, so no Redis or Postgres is needed.
import { UserEvent, UserProfile } from '../../../../shared/types';
import { UserProfileService } from './UserProfileService';
import { UserProfileRepository } from '../infra/UserProfileRepository';

jest.mock('../infra/UserProfileRepository', () => {
  const saved = new Map();
  return { UserProfileRepository: {
    getUserProfile: jest.fn(async (id: string) => saved.get(id) ?? null),
    saveUserProfile: jest.fn(async (profile: UserProfile) => { saved.set(profile.userId, profile); }),
  } };
});

const send = (userId: string, eventType: UserEvent['eventType'], gameTitle = 'Chess') => UserProfileService.processUserEvent({
  userId, sessionId: 's', eventType, geoLocation: 'US', deviceInfo: { type: 'desktop', os: 'x' },
  streamMetadata: { category: 'Board', gameTitle, streamerId: 'streamer', viewerCount: 1 },
  timestamp: Date.UTC(2026, 0, 1, 15),
});

test('a first view creates a profile and saves it', async () => {
  const profile = await send('new', 'stream_view');
  expect(profile.interests.gaming.Chess).toBeCloseTo(0.1);
  expect(profile.behaviorPatterns.activeHours).toEqual([15]);
  expect(UserProfileRepository.saveUserProfile).toHaveBeenCalledWith(profile);
});

test('an old interest fades as new ones appear', async () => {
  await send('fades', 'stream_view', 'Chess');
  const profile = await send('fades', 'stream_view', 'Go');
  expect(profile.interests.gaming.Chess).toBeCloseTo(0.095);
  expect(profile.interests.gaming.Go).toBeCloseTo(0.1);
});

test('scores never pass 1, however many events arrive', async () => {
  let profile!: UserProfile;
  for (let i = 0; i < 200; i++) profile = await send('busy', 'ad_click');
  expect(profile.behaviorPatterns.engagementRate).toBe(1);
  for (let i = 0; i < 200; i++) profile = await send('busy', 'channel_follow');
  expect(profile.interests.streamers.streamer).toBeLessThanOrEqual(1);
});
