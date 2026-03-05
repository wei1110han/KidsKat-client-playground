import { Child } from '@/bus/child';
import { Event } from '@/bus/event';

export const buildSelectedFriendIds = (
  friends: Child.Item[] = [],
): Set<number | string> => {
  if (!friends.length) return new Set();
  return new Set(friends.map((friend) => friend.id));
};

export const filterEventsByFriendIds = (
  eventsMap: Record<string, Event.Item[]>,
  friendIds: Set<number | string>,
): Record<string, Event.Item[]> => {
  if (!friendIds.size) return eventsMap;

  return Object.entries(eventsMap).reduce((acc, [date, eventsList]) => {
    const matchedEvents = eventsList.filter((event) =>
      event.eventKids?.some((kid) => friendIds.has(kid.kidId)),
    );

    if (matchedEvents.length > 0) {
      acc[date] = matchedEvents;
    }

    return acc;
  }, {} as Record<string, Event.Item[]>);
};
