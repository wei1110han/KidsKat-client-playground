import { Child } from '@/bus/child';

export const sortChildren = (children: Child.Item[]) =>
  [...children].sort((prev, current) => prev.name.localeCompare(current.name));
