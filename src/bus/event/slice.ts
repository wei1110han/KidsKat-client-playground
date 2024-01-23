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
} from './thunk';
import { isApiError } from '@/guards';
import { fetchFriendsItems } from './thunk/fetch.thunk';
import { Event } from './namespace';

const excludeEvent = (id: number) => (event: Event.Item) => event.id !== id;

const changeNotReactedEvent = (id: number, events: Event.Item[]) => {
  const index = events.findIndex(event => event.id === id);

  if (index === -1) return events;

  const event = {
    ...events[index],
    isNotReacted: false,
  };

  return [...events.slice(0, index), event, ...events.slice(index + 1)];
};

export const getEventDate = (event: Event.Item | null) => {
  if (!event) return '';
  const [date] = event.startDate.split('T');

  return date;
};

const initialState: EventState = {
  mainItems: {},
  newItems: [],
  subItems: {},
  lastItems: {
    HEADING_TO: [],
    INVITE: [],
    OPEN_HOUSE: [],
  },
  friendsItems: {},
  detail: null,
};

const slice = createSlice({
  name: 'Event',
  initialState,
  reducers: {
    reset: () => initialState,
    clearDetail: state => {
      state.detail = null;
    },
    createItem: (state, action: PayloadAction<Event.Item>) => {
      const data = action.payload;

      const date = getEventDate(data);

      state.mainItems[date] = [...(state.mainItems[date] || []), data];
      state.subItems[date] = [...(state.subItems[date] || []), data];
      state.lastItems[data.type] = [
        ...(state.lastItems[data.type] || []),
        data,
      ].slice(0, 5);
      state.newItems = [...state.newItems, data];
    },

    removeItem: (state, action: PayloadAction<Event.Item>) => {
      const { type, id } = action.payload;
      const date = getEventDate(action.payload);

      state.mainItems[date] = state.mainItems[date]?.filter(excludeEvent(id));
      state.subItems[date] = state.subItems[date]?.filter(excludeEvent(id));
      state.friendsItems[date] = state.friendsItems[date]?.filter(
        excludeEvent(id),
      );
      state.lastItems[type] = state.lastItems[type]?.filter(excludeEvent(id));
      state.newItems = state.newItems.filter(excludeEvent(id));
    },
  },
  extraReducers: builder => {
    builder.addCase(createItem.fulfilled, (state, action) => {
      // const data = action.payload;
      // if (!isApiError(data)) {
      //   const date = getEventDate(data);
      //   state.mainItems[date] = [...(state.mainItems[date] || []), data];
      //   state.subItems[date] = [...(state.subItems[date] || []), data];
      //   state.lastItems[data.type] = [
      //     ...(state.lastItems[data.type] || []),
      //     data,
      //   ].slice(0, 5);
      // }
    });
    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const { event, id } = data;
        const date = getEventDate(event);
        const prevDate = getEventDate(state.detail);

        state.mainItems[prevDate] = state.mainItems[prevDate]?.filter(
          excludeEvent(id),
        );
        state.subItems[prevDate] = state.subItems[prevDate]?.filter(
          excludeEvent(id),
        );
        state.friendsItems[prevDate] = state.friendsItems[prevDate]?.filter(
          excludeEvent(id),
        );

        if (state.detail) {
          state.lastItems[state.detail.type] = state.lastItems[
            state.detail.type
          ]?.filter(excludeEvent(id));
        }

        state.mainItems[date] = [...(state.mainItems[date] || []), event];
        state.subItems[date] = [...(state.subItems[date] || []), event];
        state.lastItems[event.type] = [
          ...(state.lastItems[event.type] || []),
          event,
        ].slice(0, 5);
        state.newItems = state.newItems.map(_event =>
          event.id === id ? event : _event,
        );

        state.detail = data.event;
      }
    });
    builder.addCase(cancelItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const { id, date, type } = data;

        state.mainItems[date] = state.mainItems[date]?.filter(excludeEvent(id));
        state.subItems[date] = state.subItems[date]?.filter(excludeEvent(id));
        state.friendsItems[date] = state.friendsItems[date]?.filter(
          excludeEvent(id),
        );
        state.lastItems[type] = state.lastItems[type]?.filter(excludeEvent(id));
        state.newItems = state.newItems.filter(excludeEvent(id));
      }
    });

    builder.addCase(acceptItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const { date, id, type } = data;

        state.mainItems[date] = changeNotReactedEvent(
          id,
          state.mainItems[date] || [],
        );
        state.subItems[date] = changeNotReactedEvent(
          id,
          state.subItems[date] || [],
        );
        state.friendsItems[date] = changeNotReactedEvent(
          id,
          state.friendsItems[date] || [],
        );
        state.lastItems[type] = changeNotReactedEvent(
          id,
          state.lastItems[type] || [],
        );

        state.newItems = state.newItems.filter(event => id !== event.id);

        if (state.detail?.id === id) {
          state.detail = {
            ...state.detail,
            isNotReacted: false,
          };
        }
      }
    });

    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.detail = data;
      }
    });

    builder.addCase(fetchSubItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.subItems = data.events;
      }
    });

    builder.addCase(fetchMainItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.mainItems = data.events;
      }
    });

    builder.addCase(fetchNewItems.fulfilled, (state, action) => {
      const data = action.payload;
      if (!isApiError(data)) {
        state.newItems = data.offset
          ? [...state.newItems, ...data.events]
          : data.events;
      }
    });
    builder.addCase(fetchFriendsItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.friendsItems = data.events;
      }
    });

    builder.addCase(fetchLastItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.lastItems[data.type] = data.events;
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
  acceptItemAsync: acceptItem,
};
