import { Avatars } from '@/assets/icons/avatars';

export namespace Child {
  export type Type = 'child' | 'pet';

  export type Item = {
    name: string;
    age: number;
    avatar: number;
    type: Type;
  };
}
