import { combineReducers } from '@reduxjs/toolkit';
import { createPersistReducer } from './middleware/persist';
import { AppState } from '@/bus/app/types';
import { UiState } from '@/bus/ui/types';
import { uiReducer } from '@/bus/ui';
import { authReducer } from '@/bus/auth';
import { AuthState } from '@/bus/auth/types';
import { appReducer } from '@/bus/app';
import { childReducer } from '@/bus/child';
import { ChildState } from '@/bus/child/types';
import { userReducer } from '@/bus/user';
import { UserState } from '@/bus/user/types';
import { familyReducer } from '@/bus/family';
import { FamilyState } from '@/bus/family/types';
import { friendReducer } from '@/bus/friend';
import { FriendState } from '@/bus/friend/types';
import { inviteReducer } from '@/bus/invite';
import { InviteState } from '@/bus/invite/types';
import { tagReducer } from '@/bus/tag';
import { TagState } from '@/bus/tag/types';
import { EventState } from '@/bus/event/types';
import { eventReducer } from '@/bus/event';
import { supportReducer } from '@/bus/support';
import { SupportState } from '@/bus/support/types';
import { notificationReducer } from '@/bus/notification';
import { NotificationState } from '@/bus/notification/types';
import { OnboardingState } from '@/bus/onboarding/types';
import { onboardingReducer } from '@/bus/onboarding';
import { subscriptionReducer } from '@/bus/subscription';
import { SubscriptionState } from '@/bus/subscription/types';
import { dateReducer } from '@/bus/date';
import { DateState } from '@/bus/date/types';
import { RefreshState } from '@/bus/refresh/types';
import { refreshReducer } from '@/bus/refresh';
import { groupReducer } from '@/bus/group';
import { GroupState } from '@/bus/group/types';
import { availabilityReducer } from '@/bus/availability';
import { AvailabilityState } from '@/bus/availability/types';

const rootReducer = combineReducers({
  app: appReducer,
  auth: createPersistReducer(authReducer, 'AUTH'),
  ui: uiReducer,
  child: createPersistReducer(childReducer, 'CHILD'),
  user: createPersistReducer(userReducer, 'USER'),
  family: createPersistReducer(familyReducer, 'FAMILY'),
  friend: createPersistReducer(friendReducer, 'FRIEND'),
  invite: createPersistReducer(inviteReducer, 'INVITE'),
  tag: createPersistReducer(tagReducer, 'TAG'),
  event: createPersistReducer(eventReducer, 'EVENT'),
  support: createPersistReducer(supportReducer, 'SUPPORT'),
  notification: createPersistReducer(notificationReducer, 'NOTIFICATION'),
  onboarding: createPersistReducer(onboardingReducer, 'ONBOARDING'),
  subscription: createPersistReducer(subscriptionReducer, 'SUBSCRIPTION'),
  group: createPersistReducer(groupReducer, 'GROUP'),
  availability: availabilityReducer,
  date: dateReducer,
  refresh: refreshReducer,
});

export type RootState = {
  app: AppState;
  ui: UiState;
  auth: AuthState;
  child: ChildState;
  user: UserState;
  family: FamilyState;
  friend: FriendState;
  invite: InviteState;
  tag: TagState;
  event: EventState;
  support: SupportState;
  notification: NotificationState;
  onboarding: OnboardingState;
  subscription: SubscriptionState;
  group: GroupState;
  availability: AvailabilityState;
  date: DateState;
  refresh: RefreshState;
};

export default rootReducer;
