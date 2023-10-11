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

  type Phone = {
    code: string;
    number: string;
  };

  export type ReqSignUp = Omit<SignUpForm, 'accepted' | 'phone'> & {
    phone: Phone;
  };

  export type ReqSignIn = {
    phoneNumber: string;
  };

  export type ReqResendCode = {
    phoneNumber: string;
  };

  export type ReqValidateCode = {
    phoneNumber: string;
    verificationCode: number;
    isFromUser?: boolean;
    parentId?: number;
  };
  export type ResValidateCode = {
    token: string;
    user: User.Detail;
  };
}
