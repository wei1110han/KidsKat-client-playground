declare module 'react-native-config' {
  export interface NativeConfig {
    API_BASE: string;
    PRIVACY_POLICY_URL: string;
    TERMS_OF_USAGE_URL: string;
    SUBSCRIPTION_POLICY_URL: string;
    HOW_TO_DELETE_USER_URL: string;
    APNS: string;
  }
  export const Config: NativeConfig;
  export default Config;
}
