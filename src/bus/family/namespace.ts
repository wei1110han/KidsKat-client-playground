export namespace Family {
  export type Statuses = 'added' | 'pending' | 'new';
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
