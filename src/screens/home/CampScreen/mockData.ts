export interface CampItem {
  id: string;
  name: string;
  avatar: string;
  camp: string;
  startDate: string;
  endDate: string;
  message?: string;
}

export const MOCK_FRIEND_CAMP: CampItem[] = [
  {
    id: '1',
    name: 'Anna',
    camp: 'Kids stock',
    avatar: 'face-1',
    startDate: '2026-11-04T00:00:00Z',
    endDate: '2026-11-15T23:59:59Z',
    message: "We're paying basketball",
  },
  {
    id: '2',
    name: 'Max',
    camp: 'Kids stock',
    avatar: 'face-3',
    startDate: '2026-10-20T08:00:00Z',
    endDate: '2026-10-25T18:00:00Z',
    message: "We're paying basketball",
  },
  {
    id: '3',
    name: 'Emilie',
    camp: 'Kids stock',
    avatar: 'face-2',
    startDate: '2026-12-01T09:00:00Z',
    endDate: '2026-12-10T20:00:00Z',
    message: "We're paying basketball",
  },
  {
    id: '4',
    name: 'Frank',
    camp: 'Kids stock',
    avatar: 'face-2',
    startDate: '2026-09-15T10:00:00Z',
    endDate: '2026-09-30T22:00:00Z',
    message: "We're paying basketball",
  },
  {
    id: '5',
    name: 'Lora',
    camp: 'Kids stock',
    avatar: 'face-2',
    startDate: '2026-01-05T00:00:00Z',
    endDate: '2026-01-12T23:59:59Z',
    message: "We're paying basketball",
  },
  {
    id: '6',
    name: 'Geneva',
    camp: 'Kids stock',
    avatar: 'face-2',
    startDate: '2026-11-10T12:00:00Z',
    endDate: '2026-11-20T12:00:00Z',
    message: "We're paying basketball",
  },
];

export const MOCK_USER_CAMP: CampItem[] = [
  {
    id: '1',
    name: 'Emilia',
    camp: 'Kids stock ',
    avatar: 'face-1',
    startDate: '2026-11-04T00:00:00Z',
    endDate: '2026-11-15T23:59:59Z',
    message: "We're paying basketball",
  },
  {
    id: '2',
    name: 'Emilia',
    camp: 'Kids stock',
    avatar: 'face-1',
    startDate: '2026-12-20T10:00:00Z',
    endDate: '2026-12-30T18:00:00Z',
    message: "We're paying basketball, so feel free to join us!",
  },
];
