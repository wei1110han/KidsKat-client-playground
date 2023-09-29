export namespace User {
  export type Detail = {
    phoneNumber: string;
    name: string;
    id: string;
  };

  export type ResFetchMe = {
    user: Detail;
  };
}
