import type { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require('dotenv').config();

const privateKey:string = process.env.PRIVATE_KEY as string;
const config: HardhatUserConfig = {
  networks: {
    hardhat: {
      hardfork: process.env.IS_COVERAGE ? 'berlin' : 'arrowGlacier'
    },
    bsc: {
      url: "https://bsc-dataseed.binance.org/",
      accounts: [privateKey]
    },
  },
  etherscan: {
    apiKey: {
      bsc: process.env.BSCSCAN_API_KEY as string,
    },
  },
  solidity: "0.8.28",
};

export default config;
