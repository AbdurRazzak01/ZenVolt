// scripts/mint10.js
require('dotenv').config();
const TronWeb = require('tronweb');

(async () => {
  try {
    const fullHost = process.env.NILE_FULLHOST || 'https://api.nileex.io';
    const pk = process.env.DEPLOYER_PRIVATE_KEY;
    const zAddr = process.env.ZVOLT_ADDR;
    if (!pk || !zAddr) throw new Error('Missing env (DEPLOYER_PRIVATE_KEY or ZVOLT_ADDR)');

    const tw = new TronWeb({ fullHost, privateKey: pk });
    const me = tw.address.fromPrivateKey(pk);

    const zAbi = [
      {"name":"mint","inputs":[{"name":"to","type":"address"},{"name":"amount","type":"uint256"}],"outputs":[],"stateMutability":"nonpayable","type":"function"},
      {"name":"decimals","inputs":[],"outputs":[{"type":"uint8"}],"stateMutability":"view","type":"function"}
    ];

    const z = await tw.contract(zAbi, zAddr);
    const dec = Number(await z.decimals().call());
    const amt = (10n * 10n ** BigInt(dec)).toString();

    console.log('Minting 10 ZVOLT to', me);
    const txid = await z.mint(me, amt).send();
    console.log('TxID:', txid);
  } catch (e) {
    console.error('MINT FAILED:', e);
    process.exit(1);
  }
})();
