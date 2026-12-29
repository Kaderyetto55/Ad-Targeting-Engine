// The campaign store is replaced with a stand-in, so no Redis or Postgres is needed.
import { AdCampaign, UserProfile } from '../../../../shared/types';
import { CampaignMatcher } from './CampaignMatcher';
import { CampaignRepository } from '../infra/CampaignRepository';

jest.mock('../infra/CampaignRepository', () => ({ CampaignRepository: { getActiveCampaigns: jest.fn() } }));
jest.mock('../../../../shared/utils/logger', () => ({ __esModule: true, default: {} }));

const campaign = (id: string, targeting: Partial<AdCampaign['targeting']> = {}, bidAmount = 1) => ({
  id,
  targeting: { demographics: {}, interests: [], geoLocations: [], deviceTypes: [], timeScheduling: [], ...targeting },
  budget: { daily: 100, total: 1000, bidAmount },
}) as unknown as AdCampaign;

const user = (demographics: Partial<UserProfile['demographics']> = {}, gaming = {}) => ({
  userId: 'u1',
  interests: { gaming, categories: {}, streamers: {} },
  demographics: { location: 'US', language: 'en', timezone: 'UTC', ageRange: '25-34', ...demographics },
}) as unknown as UserProfile;

const matched = async (campaigns: AdCampaign[], userProfile: UserProfile, context?: object) => {
  (CampaignRepository.getActiveCampaigns as jest.Mock).mockResolvedValue(campaigns);
  return (await CampaignMatcher.match({ userProfile, context })).matches.map((m) => m.campaign.id);
};

const adultsOnly = campaign('adults', { demographics: { ageRanges: ['25-34', '35-44'] } });
const usOnly = campaign('us', { geoLocations: ['US'] });

test('an age-limited ad reaches the right age and not the wrong one', async () => {
  expect(await matched([adultsOnly], user())).toEqual(['adults']);
  expect(await matched([adultsOnly], user({ ageRange: '13-17' }))).toEqual([]);
});

test('an age-limited ad is not shown when the age is unknown', async () => {
  expect(await matched([adultsOnly], user({ ageRange: undefined }))).toEqual([]);
});

test('a country-limited ad is not shown when the country is wrong or unknown', async () => {
  expect(await matched([usOnly], user())).toEqual(['us']);
  expect(await matched([usOnly], user({ location: 'FR' }))).toEqual([]);
  expect(await matched([usOnly], user({ location: '' }))).toEqual([]);
});

test('interests must be strong enough to count', async () => {
  const chess = campaign('chess', { interests: ['Chess'] });
  expect(await matched([chess], user({}, { Chess: 0.5 }))).toEqual(['chess']);
  expect(await matched([chess], user({}, { Chess: 0.1 }))).toEqual([]);
});

test('device and hour limits are respected', async () => {
  const evening = campaign('tv', { deviceTypes: ['tv'], timeScheduling: [{ dayOfWeek: 1, startHour: 18, endHour: 22 }] });
  expect(await matched([evening], user(), { deviceType: 'tv', hourOfDay: 20 })).toEqual(['tv']);
  expect(await matched([evening], user(), { deviceType: 'mobile', hourOfDay: 20 })).toEqual([]);
  expect(await matched([evening], user(), { deviceType: 'tv', hourOfDay: 9 })).toEqual([]);
});

test('the higher bid comes first', async () => {
  expect(await matched([campaign('low', {}, 1), campaign('high', {}, 5)], user())).toEqual(['high', 'low']);
});
