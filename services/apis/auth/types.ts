// SIGN UP OTP SEND
export type SignUpOtpSendApiPayload = {
  moNumber: number;
};
export type SignUpOtpSendApiResponse = {
  status: 'success' | 'error';
  message: string;
  tokenId: string;
};

// REGISTER USER
export type RegisterUserApiPayload = {
  moNumber: number;
  otp: number;
};
export type RegisterUserApiResponse = {
  status: 'success' | 'error';
  message: string;
};

// LOG IN OTP SEND
export type LoginOtpSendApiPayload = {
  moNumber: number;
};
export type LoginOtpSendApiResponse = {
  status: 'success' | 'error';
  message: string;
  tokenId: string;
};

// LOGIN USER
export type LoginUserApiPayload = {
  moNumber: number;
  otp: number;
};
export type LoginUserApiResponse =
  | {
    status: 'success';
    message: string;
    authToken: string;
    user: {
      firstSetup: boolean;
    };
  }
  | {
    status: 'error';
    message: string;
  };

// LOGGED IN USER
export type LoggedInUserApiResponse = {
  status: 'success' | 'error';
  message: string;
  user: {
    _id: string;
    moNumber: number;
    cityCode: string;
    role: string;
    permission: any[];
    firstSetup: boolean;
    username: string;
    is_active: boolean;
    createdAt: string;
    updatedAt: string;
    name?: string;
    gender: string;
  };
};

// LOGOUT
export type LogoutApiResponse = {
  status: 'success' | 'error';
  message: string;
};

// DELETE USER
export type DeleteUserApiResponse = {
  status: 'success'| 'error';
  message: string;
};

// SET FCM TOKEN
export type SetFcmTokenPayload = {
  fcmToken: string
};
export type SetFcmTokenResponse = {
  status: "success" | "error";
  message: string;
};