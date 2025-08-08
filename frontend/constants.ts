// The Aptos network the dapp is using
export const NETWORK = import.meta.env.VITE_APTOS_NETWORK ?? "testnet";
// The address of the published module (will be set after deployment)
export const MODULE_ADDRESS = import.meta.env.VITE_MODULE_ADDRESS ?? "0x123";
// The API key for the Aptos API
export const APTOS_API_KEY = import.meta.env.VITE_APTOS_API_KEY ?? "AG-CTF1VI7HBZVEMDR285K8JXZZBXHYIQ2FX";
