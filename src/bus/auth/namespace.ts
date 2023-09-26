export namespace Auth {
  export type SignUpForm = {
    name: string;
    nickname: string;
    accepted?: boolean;
    phone: {
      id: number;
      number?: string;
    };
  };

  export type ReqSignUp = {
    name: string;
    nickname: string;
    phone: {
      code: string;
      number: string;
    };
  };

  export type ReqResendCode = {
    phone: string;
  };

  export type ReqValidateCode = {
    phone: string;
    code: string;
  };
}
