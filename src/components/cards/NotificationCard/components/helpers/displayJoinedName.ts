import { Child } from '@/bus/child';

export const displayJoinedName = (kids: Child.Item[] | undefined) => {
  if (!kids?.length) return '';

  const firstName = kids[0].name;
  return kids.length > 1 ? `${firstName}...` : firstName;
};
