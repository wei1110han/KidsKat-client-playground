export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING';
  export type Item = {
    id: number;
    nickname: string;
    kidsCount: number;
    parentsCount: number;
    friendshipStatus: Statuses | null;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {
    families: Item[];
  };

  export type ReqInviteItem = {};
}
