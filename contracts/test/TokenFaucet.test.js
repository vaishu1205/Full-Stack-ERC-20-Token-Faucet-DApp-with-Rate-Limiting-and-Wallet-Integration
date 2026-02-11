const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token Faucet DApp", function () {
  let token;
  let faucet;
  let owner;
  let user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const FaucetToken = await ethers.getContractFactory("FaucetToken");
    token = await FaucetToken.deploy();
    await token.waitForDeployment();

    const TokenFaucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await TokenFaucet.deploy(await token.getAddress());
    await faucet.waitForDeployment();

    await token.setFaucet(await faucet.getAddress());
  });

  it("deploys token and faucet correctly", async function () {
    expect(await faucet.admin()).to.equal(owner.address);
    expect(await token.faucet()).to.equal(await faucet.getAddress());
  });

  it("allows a user to claim tokens successfully", async function () {
    await faucet.connect(user).requestTokens();

    const balance = await token.balanceOf(user.address);
    expect(balance).to.equal(ethers.parseEther("100"));

    const claimed = await faucet.totalClaimed(user.address);
    expect(claimed).to.equal(ethers.parseEther("100"));
  });
});
