import { Child } from '@/bus/child';

export const displayJoinedName = (kids: Child.Item[] | undefined) => {
  if (!kids?.length) return '';

  return kids.map((kid) => kid.name).join(', ');
};
