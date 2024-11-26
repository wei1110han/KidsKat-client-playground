import { Child } from '@/bus/child';
import { sortChildren } from './sortChildren';

interface Families {
  [key: number]: Child.Item[];
}

export const groupKidsByFamily = (value: Child.Item[]): Child.Item[] => {
  const families: Families = {};

  [...value].forEach(item => {
    if (families[item.familyId || 0]) {
      return families[item.familyId || 0].push(item);
    }

    families[item.familyId || 0] = [item];
  });

  return Object.values(families).flatMap(item => sortChildren(item));
};
