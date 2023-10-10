import { Child } from '../child';

export namespace Event {
  export type EventTypes = 'open-house' | 'heading-to' | 'invite';
  export type Item = {
    id: number;
    type: EventTypes;
    creator: {
      name: string;
      type: Child.Type;
      avatar: number;
    };

    startTimestamp: string;
    endTimestamp: string;

    location: string;
  };

  export type Form = {
    type: EventTypes | '';
  };
}
