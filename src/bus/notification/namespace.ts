export namespace Notification {
  export type Types =
    | 'CREATED_EVENT'
    | 'UPDATED_EVENT'
    | 'REQUEST_ACCEPTED'
    | 'CANCELED_EVENT'
    | 'NEW_INCOMING_REQUEST'
    | 'REQUEST_NOT_ACCEPTED'
    | 'REPLIED_EVENT';

  export type Item = {
    id: number;
    type: Types;
  };

  export type Data = {
    type: Types;
    notification: string;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {};

  export type ReqRemoveItems = {};
  export type ResRemoveItems = {};

  export type ReqRemoveItem = { id: number };
  export type ResRemoveItem = {};
}
