const INITIAL_STATE = {
  email: '',
  password: '',
  screen_name: '',
  company: '',
  trade: '',
  auth_token: '',
  user_id: '',
  roles: '',
  pending_hoist_request: '',
  errorFlag: false,
  spinner: false
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'EMAIL_CHANGED':
      return { ...state, email: action.payload };
    case 'PASSWORD_CHANGED':
      return { ...state, password: action.payload };
    case 'SCREENNAME_CHANGED':
      return { ...state, screen_name: action.payload };
    case 'COMPANY_CHANGED':
      return { ...state, company: action.payload };
    case 'TRADE_CHANGED':
      return { ...state, trade: action.payload };
    case 'LOGIN_FAILED':
      return { ...state, errorFlag: true, password: '', spinner: false };
    case 'LOGIN_USER_SUCCESS':
      return { ...state, ...action.payload, spinner: false };
    case 'REGISTRATION_FAILED':
      return { ...state, errorFlag: true, spinner: false };
    case 'LOAD_SPINNER':
      return { ...state, spinner: true };
    case 'LOGOUT':
      return { ...state, ...INITIAL_STATE, spinner: false };
    default:
      return state;
  }
};
