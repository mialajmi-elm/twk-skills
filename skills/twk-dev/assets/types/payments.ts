/** Trusted return routes and packaged pages for the native payment handoff. */
export interface PaymentConfiguration {
  callbackSuccessUrlList: string[];
  callbackFailureUrlList: string[];
  successPageName: string;
  failurePageName: string;
}

/** Native interface used on supported hosts without the four-argument TWK wrapper. */
export interface PaymentBridge {
  /** Send a JSON-encoded PaymentConfiguration. This does not verify settlement. */
  paymentConfig(config: string): void;
}
