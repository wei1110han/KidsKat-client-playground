export namespace User {
  export type Detail = {
    phoneNumber: string;
    name: string;
    id: number;
  };

  export type ResFetchMe = {
    user: Detail;
  };
}
