declare module 'payu-upi-bolt-ui-rn' {
  export interface PaymentParams {
    txnId: string;
    amount: string;
    firstName: string;
    productInfo: string;
    surl: string;
    furl: string;
    ios_surl?: string;
    ios_furl?: string;
    initiationMode?: string;
    purpose?: string;
    udf1?: string;
    udf2?: string;
    udf3?: string;
    udf4?: string;
    udf5?: string;
    isCCTxnEnabled?: boolean;
  }

  export interface BoltConfig {
    merchantName: string;
    merchantKey: string;
    phone: string;
    email: string;
    requestId: string;
    pluginTypes: string[];
    isProduction: boolean;
    issuingBanks?: string[];
    refId?: string;
    clientId?: string[];
    excludedBanksIINs?: string[];
  }

  export interface HashData {
    hashName: string;
    [key: string]: string;
  }

  export interface PayUUPIBoltUiSdk {
    initSDK(config: BoltConfig): void;
    payURegisterAndPay(params: PaymentParams): void;
    openUPIManagement(screenType: string): void;
    hashGenerated(data: HashData): void;
    addListener(eventName: string): void;
    removeListeners(count: number): void;
  }

  const PayUUPIBoltUiSdk: PayUUPIBoltUiSdk;
  export default PayUUPIBoltUiSdk;
}