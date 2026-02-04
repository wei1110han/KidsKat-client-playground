export interface MockItem {
  id: string;
  location?: string;
  startDate: string;
  endDate: string;
  note?: string;
  eventIcon: number;
  createdByUser: { name: string };
}

export const MOCK_FRIEND: MockItem[] = [
  {
    id: '1',
    location: 'Kids stock',
    startDate: '2026-11-04T00:00:00Z',
    endDate: '2026-11-15T23:59:59Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Anna',
    },
  },
  {
    id: '2',
    location: 'Kids stock',
    startDate: '2026-10-20T08:00:00Z',
    endDate: '2026-10-25T18:00:00Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Max',
    },
  },
  {
    id: '3',
    location: 'Kids stock',
    startDate: '2026-12-01T09:00:00Z',
    endDate: '2026-12-10T20:00:00Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Emilie',
    },
  },
  {
    id: '4',
    location: 'Kids stock',
    startDate: '2026-09-15T10:00:00Z',
    endDate: '2026-09-30T22:00:00Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Frank',
    },
  },
  {
    id: '5',
    location: 'Kids stock',
    startDate: '2026-01-05T00:00:00Z',
    endDate: '2026-01-12T23:59:59Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Lora',
    },
  },
  {
    id: '6',
    location: 'Kids stock',
    startDate: '2026-11-10T12:00:00Z',
    endDate: '2026-11-20T12:00:00Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Geneva',
    },
  },
];

export const MOCK_USER: MockItem[] = [
  {
    id: '1',
    location: 'Kids stock',
    startDate: '2026-11-04T00:00:00Z',
    endDate: '2026-11-15T23:59:59Z',
    note: "We're paying basketball",
    eventIcon: 12,
    createdByUser: {
      name: 'Emilie',
    },
  },
  {
    id: '2',
    location: 'Kids stock',
    startDate: '2026-12-20T10:00:00Z',
    endDate: '2026-12-30T18:00:00Z',
    note: "We're paying basketball, so feel free to join us! We will be at the school ",
    eventIcon: 11,
    createdByUser: {
      name: 'Emilie',
    },
  },
];
