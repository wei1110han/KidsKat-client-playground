import { RootState } from '@/store/rootReducer';
import { AnyAction, ThunkAction } from '@reduxjs/toolkit';

export namespace Refresh {
  export type Type = 'kid';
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
