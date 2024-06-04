import { RootState } from '@/store/rootReducer';

export const getToken = (state: RootState) =>
  state.auth.token ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyLCJmYW1pbHlJZCI6MTYsImlhdCI6MTcxNzQxMDQxNSwiZXhwIjoxNzQ4OTQ2NDE1fQ.3x5lgdOynTjdFFl3IuLReqpILounuW-pCYmTGnY1brs';
