// One place to change the things that are still undecided.

// THE NAME SWITCH. Change this one line to "sevenmetals" and the logo and every
// mention of the name across the site follow. (Or set NEXT_PUBLIC_BRAND_NAME at build.)
const NAME: "7metals" | "sevenmetals" = "7metals";

// Where the partner application and scrap enquiry forms are sent (a Zapier or
// Google Sheet webhook URL). While this is empty the forms run in preview mode
// and tell the visitor nothing was sent.
const FORM_ENDPOINT = "";

const env = process.env.NEXT_PUBLIC_BRAND_NAME;
export const brand = {
  name: (env === "sevenmetals" || env === "7metals" ? env : NAME) as "7metals" | "sevenmetals",
  tagline: "Seven metals. Seven days.",
  share: 50, // partner share of the yard price on steel, per cent (other metals are negotiable)
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || FORM_ENDPOINT,
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${basePath}${p}`;
