## Architecture

The application follows a clean separation of concerns between smart contracts, frontend, and infrastructure.

Youtube Video: https://youtu.be/1B87g_jWdck

### Smart Contracts Layer

- **ERC-20 Token Contract**  
  Implements a fixed-supply ERC-20 token using OpenZeppelin. Minting is restricted so that only the faucet contract can mint new tokens, preventing unauthorized token creation.

- **Token Faucet Contract**  
  Acts as the sole distributor of tokens. It enforces:
  - A fixed token amount per claim
  - A strict 24-hour cooldown between claims per address
  - A lifetime maximum claim limit per address  
    All rules are enforced on-chain, making them immutable and trustless.

### Frontend Layer

- Built using **React + Vite**
- Integrates with Ethereum wallets via **EIP-1193 (MetaMask)**
- Uses **ethers.js** for blockchain interactions
- Displays real-time on-chain data such as balances, cooldown status, and remaining allowance
- Exposes a deterministic `window.__EVAL__` interface for automated evaluation

### Infrastructure Layer

- Fully containerized using **Docker**
- Application starts with a single `docker compose up` command
- Exposes a `/health` endpoint for readiness checks
- All network URLs and contract addresses are configurable via environment variables

## Deployed Contracts (Sepolia Testnet)

The smart contracts are deployed on the Sepolia Ethereum testnet and fully verified on Etherscan.

- **ERC-20 Token Contract**  
  Address: `0x0b5D159a2D4d3A856Cca05F76131C6EBc94D4d9a`  
  Etherscan: https://sepolia.etherscan.io/address/0x0b5D159a2D4d3A856Cca05F76131C6EBc94D4d9a#code

- **Token Faucet Contract**  
  Address: `0x409Da0Cb0AB4e4526774036fEC8D42018f5dC29A`  
  Etherscan: https://sepolia.etherscan.io/address/0x409Da0Cb0AB4e4526774036fEC8D42018f5dC29A#code

  ## How to Run Locally (Docker)

### Prerequisites

- Docker
- Docker Compose
- MetaMask browser extension

### Steps

1. Clone the repository:

```bash
git clone <your-github-repo-url>
cd token-faucet-dapp

```

## Environment Variables

The application uses environment variables for configuration.  
A template file `.env.example` is provided in the repository.

### Required Variables

| Variable              | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| `SEPOLIA_RPC_URL`     | Sepolia RPC endpoint (used for contract deployment)          |
| `PRIVATE_KEY`         | Wallet private key for deployment (never commit real values) |
| `ETHERSCAN_API_KEY`   | Etherscan API key for contract verification                  |
| `VITE_RPC_URL`        | Sepolia RPC URL used by the frontend                         |
| `VITE_TOKEN_ADDRESS`  | Deployed ERC-20 token contract address                       |
| `VITE_FAUCET_ADDRESS` | Deployed faucet contract address                             |

### Notes

- Never commit real private keys or secrets
- `.env` is excluded from version control
- `.env.example` only documents required variables

## Security Considerations

- Minting privileges are strictly restricted so that only the faucet contract can mint new tokens.
- All rate-limiting rules (cooldown and lifetime limits) are enforced on-chain, preventing frontend or off-chain manipulation.
- State updates follow the checks-effects-interactions pattern to avoid reentrancy vulnerabilities.
- Solidity version 0.8.x is used to benefit from built-in overflow and underflow protection.
- Sensitive values such as private keys and API keys are never committed to version control.
- Contract source code is verified on Etherscan for full transparency.

## Known Limitations & Future Improvements

- The faucet currently supports a single ERC-20 token; multi-token support could be added in the future.
- There is no admin UI for pause/unpause functionality; administrative actions are performed directly via contract interaction.
- The frontend UI can be further enhanced with advanced analytics and historical claim tracking.
- Gas optimization could be further improved by batching reads and optimizing storage access patterns.
- Multi-chain support could be added to deploy the faucet across additional testnets or mainnet.
