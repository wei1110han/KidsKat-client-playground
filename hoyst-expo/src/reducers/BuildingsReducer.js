const INITIAL_STATE = [];

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'BUILDINGS_LOADED':
      return action.payload;
    default:
      return state;
  }
};
