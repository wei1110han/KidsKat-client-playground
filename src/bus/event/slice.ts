import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { EventState } from './types';
import {
  createItem,
  fetchLastItems,
  fetchMainItems,
  fetchSubItems,
  fetchDetail,
  fetchNewItems,
  cancelItem,
  updateItem,
  acceptItem,
  viewItem,
  createNote,
  updateNote,
} from './thunk';
import { isApiError } from '@/guards';
import { fetchFriendsItems } from './thunk/fetch.thunk';
import { Event } from './namespace';

const excludeEvent = (id: number) => (event: Event.Detail) => event.id !== id;
const changeEvent =
  (oldId: number, newEvent: Event.Detail) => (event: Event.Detail) =>
    event.id === oldId ? newEvent : event;

const changeIsReactedEvent = (
  id: number,
  events: Event.Item[],
  newGuestKids: Event.Detail['guestKids'] = [],
) => {
  const index = events.findIndex((event) => event.id === id);

  if (index === -1) return events;

  const event = {
    ...events[index],
    isReacted: true,
    guestKids: newGuestKids,
  };

  return [...events.slice(0, index), event, ...events.slice(index + 1)];
};

export const getEventDate = (event: Event.Item | null) => {
  if (!event) return '';
  const [date] = event.startDate.split('T');

  return date;
};

const getNewUniqueArray = (events: Event.Item[], newEvents: Event.Item[]) => {
  const now = Date.now();
  const seenIds = new Set<number>();

  return [...newEvents, ...events].filter(({ id, endDate, startDate }) => {
    const eventTime = new Date(endDate || startDate).getTime();

    if (eventTime < now || seenIds.has(id)) return false;

    seenIds.add(id);
    return true;
  });
};

const initialState: EventState = {
  mainItems: [],
  newItems: [],
  subItems: [],
  lastItems: {
    HEADING_TO: [],
    INVITE: [],
    AVAILABLE: [],
    CAMP: [],
  },
  friendsItems: [],
  detail: null,
  list: [],
};

const slice = createSlice({
  name: 'Event',
  initialState,
  reducers: {
    reset: () => initialState,
    clearDetail: (state) => {
      state.detail = null;
    },

    saveDetail: (state, action: PayloadAction<Event.Detail>) => {
      state.detail = action.payload;
    },
    createItem: (state, action: PayloadAction<Event.Item>) => {
      const data = action.payload;

      state.list = getNewUniqueArray(state.list, [data]);
      state.mainItems = [...state.mainItems, data];
      state.subItems = [...state.subItems, data];
      state.lastItems[data.type] = [
        ...(state.lastItems[data.type] || []),
        data,
      ].slice(0, 5);
    },

    removeItem: (state, action: PayloadAction<Event.Item>) => {
      const { type, id } = action.payload;

      state.list = state.list.filter(excludeEvent(id));
      state.mainItems = state.mainItems.filter(excludeEvent(id));
      state.subItems = state.subItems.filter(excludeEvent(id));
      state.friendsItems = state.friendsItems.filter(excludeEvent(id));
      state.lastItems[type] = state.lastItems[type]?.filter(excludeEvent(id));
      state.newItems = state.newItems.filter(excludeEvent(id));
    },
  },
  extraReducers: (builder) => {
    builder.addCase(cancelItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const { id, type } = data;

        state.list = state.list.filter(excludeEvent(id));
        state.mainItems = state.mainItems.filter(excludeEvent(id));
        state.subItems = state.subItems.filter(excludeEvent(id));
        state.friendsItems = state.friendsItems.filter(excludeEvent(id));
        state.lastItems[type] = state.lastItems[type]?.filter(excludeEvent(id));
        state.newItems = state.newItems.filter(excludeEvent(id));
      }
    });

    builder.addCase(acceptItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const { id, type } = data;

        state.list = changeIsReactedEvent(id, state.list, data.data.guestKids);

        state.mainItems = changeIsReactedEvent(
          id,
          state.mainItems || [],
          data.data.guestKids,
        );
        state.subItems = changeIsReactedEvent(
          id,
          state.subItems || [],
          data.data.guestKids,
        );
        state.friendsItems = changeIsReactedEvent(
          id,
          state.friendsItems || [],
          data.data.guestKids,
        );
        state.lastItems[type] = changeIsReactedEvent(
          id,
          state.lastItems[type] || [],
          data.data.guestKids,
        );

        state.newItems = state.newItems.filter((event) => id !== event.id);

        if (state.detail?.id === id) {
          state.detail = {
            ...state.detail,
            guestKids: data.data.guestKids,
            isReacted: true,
          };
        }
      }
    });

    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, [data]);

        state.detail = data;
      }
    });

    builder.addCase(fetchSubItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, data.data);

        state.subItems = data.events;
      }
    });

    builder.addCase(fetchMainItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, data.data);
        state.mainItems = data.events;
      }
    });

    builder.addCase(fetchNewItems.fulfilled, (state, action) => {
      const data = action.payload;
      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, data.data);

        state.newItems = data.offset
          ? [...state.newItems, ...data.data]
          : data.data;
      }
    });
    builder.addCase(fetchFriendsItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, data.data);
        state.friendsItems = data.events;
      }
    });

    builder.addCase(fetchLastItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = getNewUniqueArray(state.list, data.events);
        state.lastItems[data.type] = data.events;
      }
    });

    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.list = state.list.map(changeEvent(data.id, data.event));
        state.mainItems = state.mainItems.map(changeEvent(data.id, data.event));
        state.subItems = state.subItems.map(changeEvent(data.id, data.event));
        state.friendsItems = state.friendsItems.map(
          changeEvent(data.id, data.event),
        );
        state.newItems = state.newItems.map(changeEvent(data.id, data.event));
        state.detail = data.event;
      }
    });
    builder.addCase(createNote.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        if (Array.isArray(state.detail?.guestNotes)) {
          state.detail?.guestNotes.push(data.event);
        } else if (state.detail) {
          state.detail.guestNotes = [data.event];
        }
      }
    });
    builder.addCase(updateNote.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        if (Array.isArray(state.detail?.guestNotes)) {
          const note = state.detail.guestNotes.find(
            (n) => n.id === data.noteId,
          );
          if (note) {
            Object.assign(note, data.event);
          }
        }
      }
    });
  },
});

export default slice.reducer;

export const eventActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchDetailAsync: fetchDetail,
  fetchMainItemsAsync: fetchMainItems,
  fetchSubItemsAsync: fetchSubItems,
  fetchLastItemsAsync: fetchLastItems,
  fetchNewItemsAsync: fetchNewItems,
  fetchFriendsItemsAsync: fetchFriendsItems,
  cancelItemAsync: cancelItem,
  updateItemAsync: updateItem,
  viewItemAsync: viewItem,
  acceptItemAsync: acceptItem,
  createNoteAsync: createNote,
  updateNoteAsync: updateNote,
};
