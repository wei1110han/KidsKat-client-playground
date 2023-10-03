export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING' | 'null';
  export type Item = {
    nickname: string;
    childrenCount: number;
    petsCount: number;
    status: Statuses;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {};

  export type ReqInviteItem = {};
}
