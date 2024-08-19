import { User } from '../user';

export namespace Auth {
  export type SignInForm = {
    phone: {
      id: number;
      number?: string;
    };
  };
  export type SignUpForm = SignInForm & {
    name: string;
    nickname: string;
    accepted?: boolean;
  };

  export type ReqSignUp = Omit<SignUpForm, 'accepted' | 'phone'> & {
    phoneNumber: string;
  };

  export type ReqSignIn = {
    phoneNumber: string;
  };

  export type ReqResendCode = {
    phoneNumber: string;
  };

  export type ReqValidateCode = {
    phoneNumber: string;
    code: string;
    isFromUser?: boolean;
    parentId?: number;
  };
  export type ResValidateCode = {
    token: string;
    user: User.Detail;
  };

  export type ReqSignOut = {
    deviceToken: string;
  };
}
