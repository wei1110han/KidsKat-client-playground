import { Child } from './namespace';

export type ChildState = {
  items: Child.Item[];
  detail: Child.Detail | null;
};
