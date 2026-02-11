// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Token.sol";

contract TokenFaucet {
    FaucetToken public token;

    uint256 public constant FAUCET_AMOUNT = 100 * 10 ** 18;
    uint256 public constant COOLDOWN_TIME = 24 hours;
    uint256 public constant MAX_CLAIM_AMOUNT = 1_000 * 10 ** 18;

    address public admin;
    bool private paused;

    mapping(address => uint256) public lastClaimAt;
    mapping(address => uint256) public totalClaimed;

    event TokensClaimed(address indexed user, uint256 amount, uint256 timestamp);
    event FaucetPaused(bool paused);

    constructor(address tokenAddress) {
        token = FaucetToken(tokenAddress);
        admin = msg.sender;
        paused = false;
    }

    function isPaused() external view returns (bool) {
        return paused;
    }

    function setPaused(bool _paused) external {
        require(msg.sender == admin, "Only admin can pause");
        paused = _paused;
        emit FaucetPaused(_paused);
    }

    function remainingAllowance(address user) public view returns (uint256) {
        if (totalClaimed[user] >= MAX_CLAIM_AMOUNT) {
            return 0;
        }
        return MAX_CLAIM_AMOUNT - totalClaimed[user];
    }

    function canClaim(address user) public view returns (bool) {
        if (paused) {
            return false;
        }

        if (totalClaimed[user] >= MAX_CLAIM_AMOUNT) {
            return false;
        }

        if (block.timestamp < lastClaimAt[user] + COOLDOWN_TIME) {
            return false;
        }

        return true;
    }

    function requestTokens() external {
        require(!paused, "Faucet is paused");
        require(
            block.timestamp >= lastClaimAt[msg.sender] + COOLDOWN_TIME,
            "Cooldown period not elapsed"
        );
        require(
            totalClaimed[msg.sender] < MAX_CLAIM_AMOUNT,
            "Lifetime claim limit reached"
        );
        require(
            remainingAllowance(msg.sender) >= FAUCET_AMOUNT,
            "Insufficient remaining allowance"
        );

        lastClaimAt[msg.sender] = block.timestamp;
        totalClaimed[msg.sender] += FAUCET_AMOUNT;

        token.mint(msg.sender, FAUCET_AMOUNT);

        emit TokensClaimed(msg.sender, FAUCET_AMOUNT, block.timestamp);
    }
}
