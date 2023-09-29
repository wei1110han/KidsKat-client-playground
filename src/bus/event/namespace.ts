export namespace Event {
  export type EventTypes = 'open-house' | 'heading-to' | 'invite';
  export type Item = {
    type: EventTypes;
    creator: string;

    startTimestamp: string;
    endTimestamp: string;

    location: string;
  };
}
