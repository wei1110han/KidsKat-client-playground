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

const changeIsReactedEvent = (
  id: number,
  events: Event.Item[],
  hasChildren: boolean,
) => {
  const index = events.findIndex(event => event.id === id);

  if (index === -1) return events;

  const event = {
    ...events[index],
    isReacted: hasChildren,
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
    builder.addCase(createItem.fulfilled, (state, action) => {});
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

        state.mainItems[date] = changeIsReactedEvent(
          id,
          state.mainItems[date] || [],
          true,
        );
        state.subItems[date] = changeIsReactedEvent(
          id,
          state.subItems[date] || [],
          true,
        );
        state.friendsItems[date] = changeIsReactedEvent(
          id,
          state.friendsItems[date] || [],
          true,
        );
        state.lastItems[type] = changeIsReactedEvent(
          id,
          state.lastItems[type] || [],
          true,
        );

        state.newItems = state.newItems.filter(event => id !== event.id);

        if (state.detail?.id === id) {
          state.detail = {
            ...state.detail,
            isReacted: true,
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
          ? [...state.newItems, ...data.data]
          : data.data;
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
