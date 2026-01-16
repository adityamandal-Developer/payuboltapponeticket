declare module 'payu-non-seam-less-react' {
  import { EmitterSubscription } from 'react-native';

  /**
   * PayU Payment Parameters
   */
  export interface PayUPaymentParams {
    /** Merchant key from PayU */
    key: string;
    /** Unique transaction ID (max 25 chars, no special chars) */
    transactionId: string;
    /** Transaction amount */
    amount: string;
    /** Product information */
    productInfo: string;
    /** Customer's first name */
    firstName: string;
    /** Customer's email */
    email: string;
    /** Customer's phone number (10 digits) */
    phone: string;
    /** Success URL for iOS */
    ios_surl: string;
    /** Failure URL for iOS */
    ios_furl: string;
    /** Success URL for Android */
    android_surl: string;
    /** Failure URL for Android */
    android_furl: string;
    /** Environment: '0' for Production, '1' for Staging/Test */
    environment: string;
    /** User credential in format: merchantKey:userId */
    userCredential: string;
    /** User token for offer engine (optional) */
    userToken?: string;
    /** Additional charges (optional) */
    additionalCharges?: string;
    /** Percentage additional charges (optional) */
    percentageAdditionalCharges?: string;
    /** Additional parameters (optional) */
    additionalParam?: {
      /** User defined field 1 */
      udf1?: string;
      /** User defined field 2 */
      udf2?: string;
      /** User defined field 3 */
      udf3?: string;
      /** User defined field 4 */
      udf4?: string;
      /** User defined field 5 */
      udf5?: string;
      /** Payment related details hash */
      payment_related_details_for_mobile_sdk?: string;
      /** VAS hash */
      vas_for_mobile_sdk?: string;
      /** Payment hash */
      payment?: string;
      /** Wallet URN for closed loop wallet */
      walletUrn?: string;
      /** Sodexo source ID */
      sodexoSourceId?: string;
    };
    /** Split payment details (optional) */
    splitPaymentDetails?: string;
    /** Standing Instruction parameters (optional) */
    payUSIParams?: {
      /** Is free trial */
      isFreeTrial?: boolean;
      /** Billing amount */
      billingAmount?: string;
      /** Billing interval */
      billingInterval?: string;
      /** Payment start date (YYYY-MM-DD) */
      paymentStartDate?: string;
      /** Payment end date (YYYY-MM-DD) */
      paymentEndDate?: string;
      /** Billing cycle: YEARLY | MONTHLY | WEEKLY | DAILY | ONCE | ADHOC */
      billingCycle?:
        | 'YEARLY'
        | 'MONTHLY'
        | 'WEEKLY'
        | 'DAILY'
        | 'ONCE'
        | 'ADHOC';
      /** Remarks */
      remarks?: string;
      /** Billing currency */
      billingCurrency?: string;
    };
  }

  /**
   * PayU Checkout Pro Configuration
   */
  export interface PayUCheckoutProConfig {
    /** Payment modes to show */
    paymentModesOrder?: string[];
    /** Auto select payment mode */
    autoSelectOtp?: boolean;
    /** Auto approve OTP */
    autoApprove?: boolean;
    /** Merchant name */
    merchantName?: string;
    /** Merchant logo URL */
    merchantLogo?: string;
    /** Show exit confirmation dialog */
    showExitConfirmationOnCheckoutScreen?: boolean;
    /** Show exit confirmation on payment screen */
    showExitConfirmationOnPaymentScreen?: boolean;
    /** Cart details */
    cartDetails?: Array<{
      /** Item name */
      itemName: string;
      /** Item amount */
      amount: string;
      /** Item quantity */
      quantity?: string;
    }>;
    /** Custom notes */
    customNote?: string;
    /** Enforce payment mode */
    enforcePaymentList?: {
      /** Payment type */
      paymentType: string;
      /** Payment codes */
      paymentCodes?: string[];
    };
  }

  /**
   * Payment Object
   */
  export interface PaymentObject {
    /** Payment parameters */
    payUPaymentParams: PayUPaymentParams;
    /** Checkout Pro configuration (optional) */
    payUCheckoutProConfig?: PayUCheckoutProConfig;
  }

  /**
   * Hash Generation Event
   */
  export interface HashGenerateEvent {
    /** Hash name */
    hashName: string;
    /** Hash string (without salt) */
    hashString: string;
    /** Post salt (for additional charges/split payment) */
    postSalt?: string;
  }

  /**
   * PayU Response
   */
  export interface PayUResponse {
    /** Transaction ID */
    txnid?: string;
    /** Merchant hash */
    mihpayid?: string;
    /** Transaction status */
    status?: string;
    /** Hash */
    hash?: string;
    /** Field 1 */
    field1?: string;
    /** Field 2 */
    field2?: string;
    /** Field 3 */
    field3?: string;
    /** Field 4 */
    field4?: string;
    /** Field 5 */
    field5?: string;
    /** Field 6 */
    field6?: string;
    /** Field 7 */
    field7?: string;
    /** Field 8 */
    field8?: string;
    /** Field 9 */
    field9?: string;
    /** Payment source */
    payment_source?: string;
    /** PG type */
    PG_TYPE?: string;
    /** Bank reference number */
    bank_ref_num?: string;
    /** Banking error code */
    bankcode?: string;
    /** Error */
    error?: string;
    /** Error message */
    error_Message?: string;
    /** Name on card */
    name_on_card?: string;
    /** Card number */
    cardnum?: string;
    /** Card type */
    cardCategory?: string;
    /** Issuing bank */
    issuing_bank?: string;
    /** Card token */
    card_token?: string;
    /** Card hash */
    card_hash?: string;
    /** Net amount debit */
    net_amount_debit?: string;
    /** Amount */
    amount?: string;
    /** Product info */
    productinfo?: string;
    /** First name */
    firstname?: string;
    /** Email */
    email?: string;
    /** Phone */
    phone?: string;
    /** UDF fields */
    udf1?: string;
    udf2?: string;
    udf3?: string;
    udf4?: string;
    udf5?: string;
    udf6?: string;
    udf7?: string;
    udf8?: string;
    udf9?: string;
    udf10?: string;
    /** Additional charges */
    additionalCharges?: string;
    /** Mode */
    mode?: string;
    /** Merchant key */
    key?: string;
    /** Unmapped status */
    unmappedstatus?: string;
    /** Discount */
    discount?: string;
    /** Offer type */
    offer_type?: string;
    /** Offer key */
    offer_key?: string;
    /** Offer failure reason */
    offer_failure_reason?: string;
    /** Address line 1 */
    address1?: string;
    /** Address line 2 */
    address2?: string;
    /** City */
    city?: string;
    /** State */
    state?: string;
    /** Country */
    country?: string;
    /** Zipcode */
    zipcode?: string;
    /** Merchant response */
    merchantResponse?: any;
  }

  /**
   * Payment Success Event
   */
  export interface PaymentSuccessEvent {
    /** PayU response */
    payuResponse: PayUResponse;
    /** Merchant response */
    merchantResponse?: any;
  }

  /**
   * Payment Failure Event
   */
  export interface PaymentFailureEvent {
    /** PayU response */
    payuResponse: PayUResponse;
    /** Merchant response */
    merchantResponse?: any;
  }

  /**
   * Payment Cancel Event (boolean indicating if transaction was initiated)
   */
  export type PaymentCancelEvent = boolean;

  /**
   * Error Event
   */
  export interface ErrorEvent {
    /** Error code */
    errorCode?: string;
    /** Error message */
    errorMessage?: string;
    /** Error description */
    errorDescription?: string;
  }

  /**
   * PayU Biz SDK
   */
  interface PayUBizSdkStatic {
    /**
     * Open checkout screen to initiate payment
     * @param paymentObject Payment parameters and configuration
     */
    openCheckoutScreen(paymentObject: PaymentObject): void;

    /**
     * Send generated hash back to SDK
     * @param hashMap Object containing hash name as key and hash value
     */
    hashGenerated(hashMap: { [hashName: string]: string }): void;

    /**
     * Add listener for payment success event
     * @param eventName Event name: 'onPaymentSuccess'
     * @param listener Callback function
     * @returns Subscription that can be removed
     */
    addListener(
      eventName: 'onPaymentSuccess',
      listener: (event: PaymentSuccessEvent) => void,
    ): EmitterSubscription;

    /**
     * Add listener for payment failure event
     * @param eventName Event name: 'onPaymentFailure'
     * @param listener Callback function
     * @returns Subscription that can be removed
     */
    addListener(
      eventName: 'onPaymentFailure',
      listener: (event: PaymentFailureEvent) => void,
    ): EmitterSubscription;

    /**
     * Add listener for payment cancel event
     * @param eventName Event name: 'onPaymentCancel'
     * @param listener Callback function
     * @returns Subscription that can be removed
     */
    addListener(
      eventName: 'onPaymentCancel',
      listener: (event: PaymentCancelEvent) => void,
    ): EmitterSubscription;

    /**
     * Add listener for error event
     * @param eventName Event name: 'onError'
     * @param listener Callback function
     * @returns Subscription that can be removed
     */
    addListener(
      eventName: 'onError',
      listener: (event: ErrorEvent) => void,
    ): EmitterSubscription;

    /**
     * Add listener for hash generation event
     * @param eventName Event name: 'generateHash'
     * @param listener Callback function
     * @returns Subscription that can be removed
     */
    addListener(
      eventName: 'generateHash',
      listener: (event: HashGenerateEvent) => void,
    ): EmitterSubscription;
  }

  const PayUBizSdk: PayUBizSdkStatic;
  export default PayUBizSdk;
}
