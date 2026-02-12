import { Event, EVENT_DESCRIPTIONS } from '@/bus/event';

export const getTitle = (eventType: Event.Types, hostName: string) => {
  switch (eventType) {
    case 'INVITE':
      return `Invite from ${hostName}`;

    case 'HEADING_TO':
      return `${hostName} ${EVENT_DESCRIPTIONS[eventType]} ...`;

    default:
      return `${hostName} ${EVENT_DESCRIPTIONS[eventType]}`;
  }
};
