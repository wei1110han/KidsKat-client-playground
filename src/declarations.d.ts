declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}

declare module '*.png' {
  import { ImageSourcePropType } from 'react-native';

  const image: ImageSourcePropType;
  export default image;
}

declare module '@env' {
  export const API_BASE_STAGE: string;
  export const API_BASE_PROD: string;
  export const API_BASE_DEV: string;

  export const PRIVACY_POLICY_URL: string;
  export const HOW_TO_DELETE_USER_URL: string;
  export const TERMS_OF_USAGE_URL: string;
  export const SUBSCRIPTION_POLICY_URL: string;
  export const APNS: string;
}
