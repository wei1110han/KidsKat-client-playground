import { Group } from '@/bus/group';

export const isGroup = (item: any): item is Group.Item => {
  return (
    item &&
    typeof item.id === 'number' &&
    typeof item.name === 'string' &&
    typeof item.code === 'number' &&
    item.ownerFamily &&
    typeof item.ownerFamily === 'object' &&
    Array.isArray(item.participatedFamilies)
  );
};
