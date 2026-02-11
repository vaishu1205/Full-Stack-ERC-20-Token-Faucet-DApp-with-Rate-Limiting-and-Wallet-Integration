import {
  getBalance,
  requestTokens,
  canClaim,
  getRemainingAllowance,
} from "./contracts";
import { connectWallet } from "./wallet";

window.__EVAL__ = {
  connectWallet: async () => {
    try {
      const address = await connectWallet();
      return address;
    } catch (err) {
      throw new Error(err.message);
    }
  },

  requestTokens: async () => {
    try {
      const txHash = await requestTokens();
      return txHash;
    } catch (err) {
      throw new Error(err.message);
    }
  },

  getBalance: async (address) => {
    try {
      return await getBalance(address);
    } catch (err) {
      throw new Error(err.message);
    }
  },

  canClaim: async (address) => {
    try {
      return await canClaim(address);
    } catch (err) {
      throw new Error(err.message);
    }
  },

  getRemainingAllowance: async (address) => {
    try {
      return await getRemainingAllowance(address);
    } catch (err) {
      throw new Error(err.message);
    }
  },

  getContractAddresses: async () => {
    return {
      token: import.meta.env.VITE_TOKEN_ADDRESS,
      faucet: import.meta.env.VITE_FAUCET_ADDRESS,
    };
  },
};
