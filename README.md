# LAB Token Project

A professional ERC20/Burnable token project using Hardhat, OpenZeppelin, and Hardhat Ignition for deployment and verification on Ethereum and Binance Smart Chain (BSC).

## Features
- ERC20 token with burnable functionality
- Written in Solidity
- Uses OpenZeppelin Contracts
- Hardhat for development, testing, and deployment
- Supports Hardhat Ignition modules
- Gas usage reporting
- Etherscan/BscScan contract verification (API v2 ready)

## Prerequisites
- Node.js >= 16.x
- npm or yarn
- [Hardhat](https://hardhat.org/)

## Getting Started

### 1. Install dependencies
```sh
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:
```
PRIVATE_KEY=your_wallet_private_key
BSCSCAN_API_KEY=your_bscscan_api_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 3. Compile Contracts
```sh
npx hardhat compile
```

### 4. Run Tests
```sh
npx hardhat test
# With gas report:
REPORT_GAS=true npx hardhat test
```

### 5. Deploy Contracts
#### Using Hardhat Ignition
```sh
npx hardhat ignition deploy ignition/DeployToken.ts --network <network_name>
```
Replace `<network_name>` with your target (e.g., `bsc`, `bscTestnet`, `sepolia`, `mainnet`).

### 6. Verify Contracts (Etherscan/BscScan API v2)
```sh
npx hardhat verify --network <network_name> <deployed_contract_address> <constructor_args>
```
- Make sure your `hardhat.config.ts` is set up for Etherscan/BscScan v2 (see below).

## Hardhat Etherscan/BscScan v2 Configuration Example
```ts
import "@nomicfoundation/hardhat-verify";
// ...existing code...
etherscan: {
  apiKey: {
    bsc: process.env.BSCSCAN_API_KEY,
    bscTestnet: process.env.BSCSCAN_API_KEY,
    mainnet: process.env.ETHERSCAN_API_KEY,
    sepolia: process.env.ETHERSCAN_API_KEY,
  },
  customChains: [
    {
      network: "bsc",
      chainId: 56,
      urls: {
        apiURL: "https://api.bscscan.com/api",
        browserURL: "https://bscscan.com"
      }
    },
    {
      network: "bscTestnet",
      chainId: 97,
      urls: {
        apiURL: "https://api-testnet.bscscan.com/api",
        browserURL: "https://testnet.bscscan.com"
      }
    }
  ],
  apiVersion: 2
},
```

## Project Structure
```
contracts/         # Solidity contracts
scripts/           # Deployment scripts
ignition/          # Hardhat Ignition modules
artifacts/         # Build artifacts (gitignored)
cache/             # Hardhat cache (gitignored)
test/              # Test files
.env               # Environment variables (gitignored)
```

## Security
- Never commit your private key or sensitive data.
- Use environment variables for secrets.

## License
[MIT](LICENSE)

---

For more, see the Hardhat, OpenZeppelin, and Etherscan/BscScan documentation.
