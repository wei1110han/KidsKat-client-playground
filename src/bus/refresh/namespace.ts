export namespace Refresh {
  export type Type = 'kid' | 'event';
  export type Action = {
    name: string;
    type: Type;
    payload: any;
    action: any;
  };

  export type ReqCallActions = {
    type: Type;
  };
}
