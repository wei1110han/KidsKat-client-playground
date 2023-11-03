export namespace User {
  export type Detail = {
    phoneNumber: string;
    name: string;
    id: number;
  };

  export type ResFetchMe = {
    user: Detail;
  };

  export type Form = {
    name: string;
    phone: {
      id: number;
      number?: string;
    };
  };

  export type ReqCreateItem = Omit<Form, 'phone'> & {
    phone: {
      number: string;
      code: string;
    };
  };

  export type ReqUpdateItem = {
    data: Partial<
      Omit<Form, 'phone'> & {
        phone: {
          number: string;
          code: string;
        };
      }
    >;
    id: number;
  };

  export type ResFetchDetail = {
    parent: Detail;
  };
  export type ReqFetchDetail = { id: number };

  export type ReqRemoveItem = {
    id: number;
  };

  export type ReqUpdateDeviceToken = {
    token: string;
  };
}
