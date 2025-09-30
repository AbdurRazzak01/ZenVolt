// scripts/check_pre.js
require('dotenv').config();
const TronWeb = require('tronweb');

(async () => {
  const fullHost = process.env.NILE_FULLHOST || 'https://api.nileex.io';
  const pk = process.env.DEPLOYER_PRIVATE_KEY;
  const preAddr = process.env.PRE_ADDR;
  if (!preAddr) throw new Error('PRE_ADDR missing in .env');

  const tw = new TronWeb({ fullHost, privateKey: pk });
  const abi = [
    {"name":"totalAttestations","inputs":[],"outputs":[{"type":"uint256"}],"stateMutability":"view","type":"function"}
  ];
  const pre = await tw.contract(abi, preAddr);
  const n = await pre.totalAttestations().call();
  console.log('totalAttestations:', String(n));
})();
