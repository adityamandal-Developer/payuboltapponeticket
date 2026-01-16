// const basePath = `https://zbbnbnvpus.loclx.io`;
// export const basePath = `https://demo-products.sequelstring.com/dmrc-buyer-dashboard`;
// export const basePath = `https://oneticket-prod-dashboard.sequelstring.com`;
// export const basePath = `https://prodromal-loida-overlate.ngrok-free.dev`;
export const basePath = `https://demo-products.sequelstring.com/payupg-testing`;
// AUTH
export const signUpOtpSendApiPath = `${basePath}/auth/otpToRegisterUser`;
export const registerUserApiPath = `${basePath}/auth/registerUser`;
export const loginOtpSendApiPath = `${basePath}/auth/otpForLoginUser`;
export const loginUserApiPath = `${basePath}/auth/loginUser`;
export const loggedInUserApiPath = `${basePath}/auth/loggedInUser`;
export const logoutApiPath = `${basePath}/auth/logout`;
export const deleteUserApiPath = `${basePath}/auth/deleteUser`;
export const setFcmTokenPath = `${basePath}/auth/setFcmToken`;

// USER
export const updateUserApiPath = `${basePath}/user/update`;

// SESSION
export const startSessionApiPath = `${basePath}/session/start`;
export const endSessionApiPath = `${basePath}/session/end`;

// <------------------------------------- CITY ----------------------------->
export const allCitiesApiPath = `${basePath}/metro/allCitiesApp`;
export const allCityLinesApiPath = `${basePath}/metro/allCityLinesApp`;
export const selectCityApiPath = `${basePath}/metro/selectCity`;
export const currectCityApiPath = `${basePath}/metro/currentCity`;

// <------------------------------------- METRO ---------------------------->
// PROVIDERS
export const requestMetroProvidersApiPath = `${basePath}/metro/requestProviders`;
export const getMetroProvidersApiPath = `${basePath}/metro/getProviders`;

// STATIONS
export const getMetroStationsApiPath = `${basePath}/metro/getAllStationsApp`;
export const findNearestStationApiPath = `${basePath}/metro/findNearestStation`;

// FARE
export const getMetroFaresApiPath = `${basePath}/metro/getFares`;

// INIT TICKET
export const initMetroTicketV2ApiPath = `${basePath}/metro/initTicketV2`;

// CONFIRM TICKET
export const confirmMetroTicketApiPath = `${basePath}/metro/confirmTicket`;

// <----------------------------- TRANSACTIONS ---------------------------------->
export const getAllTransactionsApiPath = `${basePath}/transactions`;
export const getRecentTransactionsApiPath = `${basePath}/transactions/recent`;

// ------------------------------ PAYMENTS -------------------------------------->
export const createPaymentApiPath = `${basePath}/payment/create`;
export const verifyPaymentApiPath = `${basePath}/payment/verify`;
export const errorPaymentApiPath = `${basePath}/payment/error`;

// <---------------------------- STATUS --------------------------------------->
export const getMetroTicketStatusApiPath = `${basePath}/metro/getStatus`;
export const isQrActiveApiPath = `${basePath}/metro/isQrActive`;

// <--------------------------- ISSUES --------------------------------------->
export const raiseMetroTicketIssueApiPath = `${basePath}/issues/raiseIssue`;
export const getAllMetroIssuesApiPath = `${basePath}/issues/getAllIssues`;
export const getMetroIssueDetailsApiPath = `${basePath}/issues/getIssueDetails`;
export const getChatApiPath = `${basePath}/issues/getChat`;
export const sendMessageApiPath = `${basePath}/issues/sendMessage`;
export const closeIssueApiPath = `${basePath}/issues/closeIssueApp`;

// <--------------------------- FAQ -------------------------------->
export const getAllFaqsApiPath = `${basePath}/faq/all`;
export const getFaqCategoriesApiPath = `${basePath}/faq/category/all`;

// <--------------------------- CANCEL TICKET -------------------------------->
export const softCancelMetroTicketApiPath = `${basePath}/metro/softCancel`;
export const hardCancelMetroTicketApiPath = `${basePath}/metro/hardCancel`;

// <--------------------------- GET VERSION -------------------------------->
export const getAppVersionApiPath = `${basePath}/app-version/latest-version`;

// <--------------------------- NOTIFICATION -------------------------------->
export const getNotificationsApiPath = `${basePath}/notification/getNotifications`;
