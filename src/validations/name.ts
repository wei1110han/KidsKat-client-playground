import { string } from 'yup';

export const name = (name: string) =>
  string()
    .required(`${name} is required`)
    .matches(/^[\p{L}\p{N}_]+$/u, 'Special symbols is not allowed')
    .min(3, `${name} is too short`)
    .max(20, `${name} is too long`);
