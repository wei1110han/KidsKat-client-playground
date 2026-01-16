export interface Slot {
  id: string;
  name: string;
  avatar: number;
  timeLabel: string;
}

export interface FetchSlotsParams {
  withoutLoading?: boolean;
}

export interface SlotsResponse {
  friendSlots: Slot[];
  userSlots: Slot[];
}
