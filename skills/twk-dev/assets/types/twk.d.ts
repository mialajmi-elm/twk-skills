// Starter subset for the window.TWK object layout. Keep only verified capabilities.
import type { TwkDeviceInfo, TwkPermission, TwkResponse, TwkToken } from "./twk-responses";
import type { LogType } from "./twk-enums";

export interface TwkV2 {
  generateToken(): Promise<TwkResponse<TwkToken>>;
}

export interface TwkHelper {
  readonly version?: string;
  V2?: TwkV2;
  generateToken(): Promise<TwkResponse<TwkToken>>;
  getDeviceInfo(): Promise<TwkResponse<TwkDeviceInfo>>;
  askCameraPermission(): Promise<TwkResponse<TwkPermission>>;
  scanCode(): Promise<TwkResponse<{ value: string }>>;
  generalLog(eventName: string, logType: LogType, logMessage: string): Promise<TwkResponse<unknown>>;
  // Only for versions exposing this four-argument wrapper.
  setPaymentConfiguration(
    callbackSuccessUrlList: string[],
    callbackFailureUrlList: string[],
    successPageName: string,
    failurePageName: string
  ): void;
}

declare global {
  interface Window {
    TWK?: TwkHelper;
  }
}
