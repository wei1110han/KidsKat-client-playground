import { Event } from '@/bus/event';

interface Result {
  [id: number]: string;
}

export const groupGuestNotesByFamilyId = (
  guestNotes: Event.GuestNote[],
): Result =>
  Object.fromEntries(
    guestNotes.map(guestNote => [guestNote.familyId, guestNote.note]),
  );
