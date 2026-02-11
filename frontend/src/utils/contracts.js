import { ethers } from "ethers";
import FaucetToken from "../abi/FaucetToken.json";
import TokenFaucet from "../abi/TokenFaucet.json";

const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

export function getReadProvider() {
  return new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
}

export function getSignerProvider() {
  if (!window.ethereum) {
    throw new Error("No Ethereum wallet found");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

export async function getTokenContract(signer = false) {
  const provider = signer
    ? await getSignerProvider().getSigner()
    : getReadProvider();
  return new ethers.Contract(TOKEN_ADDRESS, FaucetToken.abi, provider);
}

export async function getFaucetContract(signer = false) {
  const provider = signer
    ? await getSignerProvider().getSigner()
    : getReadProvider();
  return new ethers.Contract(FAUCET_ADDRESS, TokenFaucet.abi, provider);
}

export async function getBalance(address) {
  const token = await getTokenContract();
  const balance = await token.balanceOf(address);
  return balance.toString();
}

export async function canClaim(address) {
  const faucet = await getFaucetContract();
  return await faucet.canClaim(address);
}

export async function getRemainingAllowance(address) {
  const faucet = await getFaucetContract();
  const allowance = await faucet.remainingAllowance(address);
  return allowance.toString();
}

export async function requestTokens() {
  const faucet = await getFaucetContract(true);
  const tx = await faucet.requestTokens();
  await tx.wait();
  return tx.hash;
}
