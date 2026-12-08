import { en } from "./i18n/en";

const endpoint = import.meta.env.PUBLIC_EARLY_ACCESS_FORM_URL;
export const signupEndpoint = import.meta.env.PROD && typeof endpoint === "string" &&
  /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint) ? endpoint : undefined;
export const interestValues = en.earlyAccess.interestOptions;
