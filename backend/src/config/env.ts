import dotenv from "dotenv";

dotenv.config();

/** TRUST_PROXY is required: a missing value would silently make every visitor share one rate-limit bucket. */
const trustProxy = process.env.TRUST_PROXY;
if (trustProxy === undefined || trustProxy.trim() === "" || Number.isNaN(Number(trustProxy))) {
  throw new Error("TRUST_PROXY must be a number (2 on Render, 1 locally). See backend/.env.example.");
}

export const env = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI as string,
  /** How many proxies sit in front of Express (see TRUST_PROXY in .env.example). 0 = trust none. */
  TRUST_PROXY: Number(trustProxy),
  /** Frontend origins allowed to call the API, from a comma-separated CORS_ORIGINS. */
  CORS_ORIGINS: (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
};