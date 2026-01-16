export namespace Ui {
  export type FormName =
    | 'sign_in'
    | 'sign_up'
    | 'logout'
    | 'resend_code'
    | 'validate_code'
    | 'child'
    | 'child_actions'
    | 'user'
    | 'user_actions'
    | 'family'
    | 'family_actions'
    | 'friend'
    | 'friend_actions'
    | 'invite'
    | 'invite_actions'
    | 'invite_bootstrap'
    | 'tag'
    | 'tag_actions'
    | 'new_event'
    | 'event_by_day'
    | 'event'
    | 'last_event'
    | 'event_detail'
    | 'event_actions'
    | 'support'
    | 'support_actions'
    | 'notification'
    | 'notification_actions'
    | 'subscription'
    | 'subscription_actions'
    | 'group'
    | 'group_actions'
    | 'availability_slots';

  export type Loader = {
    name: FormName;
    loading: boolean;
    global?: boolean;
  };

  export type ProjectId = {
    id?: string;
  };

  export type Form = {
    name: FormName;
    command: 'reset' | 'next';
  };

  export type Refresh = 'new_events';

  export type Route = {
    name: string;
    payload: any;
  };
}
