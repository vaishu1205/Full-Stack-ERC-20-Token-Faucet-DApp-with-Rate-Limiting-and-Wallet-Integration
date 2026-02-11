import { ethers } from "ethers";

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("No Ethereum wallet found");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_requestAccounts", []);

  return accounts[0];
}

export function getProvider() {
  if (!window.ethereum) {
    throw new Error("No Ethereum wallet found");
  }
  return new ethers.BrowserProvider(window.ethereum);
}
