/*global fetch:false*/
export const emailChanged = (email) => {
  return {
    type: 'EMAIL_CHANGED',
    payload: email
  };
};

export const passwordChanged = (password) => {
  return {
    type: 'PASSWORD_CHANGED',
    payload: password
  };
};

export const screenNameChanged = (screen_name) => {
  return {
    type: 'SCREENNAME_CHANGED',
    payload: screen_name
  };
};

export const companyChanged = (company) => {
  return {
    type: 'COMPANY_CHANGED',
    payload: company
  };
};

export const tradeChanged = (trade) => {
  return {
    type: 'TRADE_CHANGED',
    payload: trade
  };
};

export const buildingsLoaded = (buildings) => {
  return {
    type: 'BUILDINGS_LOADED',
    payload: buildings
  };
};
//
// export const buildingChanged = (building) => {
//   return {
//     type: 'BUILDING_CHANGED',
//     payload: building
//   };
// };

export const logout = () => {
  return {
    type: 'LOGOUT',
    payload: {}
  };
};
