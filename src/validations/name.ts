import { string } from 'yup';

export const name = (name: string) =>
  string()
    .required(`Please enter a ${name.toLowerCase()}`)
    .matches(/^[\p{L}\p{N}_\- `'’‚‘‛,，]+$/u, 'Special symbols are not allowed')
    .min(2, `${name} is too short`)
    .max(20, `${name} is too long`);
