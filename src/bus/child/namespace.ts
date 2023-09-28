import { Avatars } from '@/assets/icons/avatars';

export namespace Child {
  export type Type = 'kid' | 'pet';
  export type TypeItem = {
    id: Type;
    value: string;
  };

  export type Item = {
    name: string;
    age: number;
    avatar: number;
    type: Type;
  };

  export type Form = {
    type: TypeItem | null;
    name: string;
    avatar: number;
    age: number;
  };
}
