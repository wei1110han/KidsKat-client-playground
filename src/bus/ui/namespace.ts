export namespace Ui {
  export type FormName =
    | 'sign_in'
    | 'sign_up'
    | 'logout'
    | 'resend_code'
    | 'validate_code';

  export type Loader = {
    name: FormName;
    loading: boolean;
  };

  export type ProjectId = {
    id?: string;
  };

  export type Form = {
    name: FormName;
    command: 'reset' | 'next';
  };
}
