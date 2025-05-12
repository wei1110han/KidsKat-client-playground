import { Family } from '@/bus/family';

export const isFamily = (item: any): item is Family.Item => {
  return (
    item &&
    typeof item.id === 'number' &&
    typeof item.nickname === 'string' &&
    Array.isArray(item.kids) &&
    Array.isArray(item.parents) &&
    (item.friendshipStatus === null ||
      typeof item.friendshipStatus === 'string')
  );
};
