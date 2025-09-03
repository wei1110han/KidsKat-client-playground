import { getDateRange } from '@/helpers';
import axios, { AxiosPromise } from 'axios';
import { Event } from './namespace';

type UpdateParams = {
  id: number;
  data: Omit<Event.ReqUpdateItem['data'], 'guestKids'> & {
    guestForRemoving?: number[];
    newGuests?: number[];
  };
};

export const apiEvent = {
  createItem: (data: Event.ReqCreateItem): AxiosPromise<Event.ResCreateItem> =>
    axios({ url: '/events', method: 'post', data }),
  updateItem: ({ id, data }: UpdateParams): AxiosPromise<Event.ResUpdateItem> =>
    axios({
      url: data?.viewed !== undefined ? `events/${id}/viewed` : `/events/${id}`,
      method: 'patch',
      data,
    }),

  cancelItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqCancelItem): AxiosPromise<Event.ResCancelItem> =>
    axios({ url: `/events/${id}/cancel`, method: 'patch', data }),

  fetchDetail: ({
    id,
  }: Event.ReqFetchDetail): AxiosPromise<Event.ResFetchDetail> =>
    axios({ url: `/events/${id}`, method: 'get' }),

  fetchMainItems: (
    params: Event.ReqFetchMainItems,
  ): AxiosPromise<Event.ResFetchMainItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  fetchSubItems: (
    params: Event.ReqFetchSubItems,
  ): AxiosPromise<Event.ResFetchSubItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  fetchLastItems: (
    params: Event.ReqFetchLastItems,
  ): AxiosPromise<Event.ResFetchLastItems> =>
    axios({ url: '/events/last', method: 'get', params }),

  fetchNewItems: (
    _params: Event.ReqFetchNewItems,
  ): AxiosPromise<Event.ResFetchNewItems> => {
    const params = {
      ..._params,
      isReacted: false,
      excludeOwnEvents: true,
    };

    return axios({
      url: '/events',
      method: 'get',
      params,
    });
  },

  fetchFriendsItems: (
    params: Event.ReqFetchFriendsItems,
  ): AxiosPromise<Event.ResFetchFriendsItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  acceptItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqAcceptItem): AxiosPromise<Event.ResAcceptItem> =>
    axios({
      url: `/events/${id}/participants`,

      method: 'patch',
      data,
    }),

  createNoteToHost: ({
    eventId,
    note,
  }: Event.ReqCreateNote): AxiosPromise<Event.GuestNote> =>
    axios({
      url: `/events/${eventId}/notes-to-host`,
      method: 'post',
      data: {
        note,
      },
    }),

  updateNoteToHost: ({
    noteId,
    note,
  }: Event.ReqUpdateNote): AxiosPromise<Event.GuestNote> =>
    axios({
      url: `/events/notes-to-host/${noteId}`,
      method: 'patch',
      data: {
        note,
      },
    }),
};
