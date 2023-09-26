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
    phone: Phone;
  };

  export type ReqResendCode = {
    phone: string;
  };

  export type ReqValidateCode = {
    phone: string;
    code: string;
  };
}
