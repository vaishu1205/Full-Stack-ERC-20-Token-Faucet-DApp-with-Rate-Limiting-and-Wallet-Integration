const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  const FaucetToken = await hre.ethers.getContractFactory("FaucetToken");
  const token = await FaucetToken.deploy();
  await token.waitForDeployment();

  const TokenFaucet = await hre.ethers.getContractFactory("TokenFaucet");
  const faucet = await TokenFaucet.deploy(await token.getAddress());
  await faucet.waitForDeployment();

  const tx = await token.setFaucet(await faucet.getAddress());
  await tx.wait();

  console.log("Token deployed to:", await token.getAddress());
  console.log("Faucet deployed to:", await faucet.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
