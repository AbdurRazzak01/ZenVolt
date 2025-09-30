require('dotenv').config();

module.exports = {
  networks: {
    nile: {
      privateKey: process.env.DEPLOYER_PRIVATE_KEY,
      consume_user_resource_percent: 30,
      fee_limit: 1_000_000_000,
      fullHost: process.env.NILE_FULLHOST || "https://api.nileex.io",
      network_id: "*",
      fullNode: process.env.NILE_FULLHOST || "https://api.nileex.io",
      solidityNode: process.env.NILE_FULLHOST || "https://api.nileex.io",
      eventServer: "https://event.nileex.io"
    }
  },
  compilers: {
    solc: {
      version: "0.8.23",
      optimizer: { enabled: true, runs: 200 }
    }
  }
};
