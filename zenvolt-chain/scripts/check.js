// scripts/check.js
require('dotenv').config();
const TronWeb = require('tronweb');

(async () => {
  try {
    const fullHost = process.env.NILE_FULLHOST || 'https://api.nileex.io';
    const pk = process.env.DEPLOYER_PRIVATE_KEY;
    if (!pk) throw new Error('DEPLOYER_PRIVATE_KEY missing in .env');

    // Provide a signer so TronWeb has owner_address set
    const tw = new TronWeb({ fullHost, privateKey: pk });
    const me = tw.address.fromPrivateKey(pk);

    const zAddr = process.env.ZVOLT_ADDR; // ZVoltRewards (ERC20-like)
    if (!zAddr) throw new Error('ZVOLT_ADDR missing in .env');

    // Minimal read ABI
    const zAbi = [
      {"name":"name","inputs":[],"outputs":[{"type":"string"}],"stateMutability":"view","type":"function"},
      {"name":"symbol","inputs":[],"outputs":[{"type":"string"}],"stateMutability":"view","type":"function"},
      {"name":"decimals","inputs":[],"outputs":[{"type":"uint8"}],"stateMutability":"view","type":"function"},
      {"name":"balanceOf","inputs":[{"name":"account","type":"address"}],"outputs":[{"type":"uint256"}],"stateMutability":"view","type":"function"}
    ];

    const z = await tw.contract(zAbi, zAddr);
    const [name, sym, decRaw, balRaw] = await Promise.all([
      z.name().call(),
      z.symbol().call(),
      z.decimals().call(),
      z.balanceOf(me).call(),
    ]);

    const dec = Number(decRaw);
    const bal = Number(balRaw) / 10 ** dec;

    console.log('Account   :', me);
    console.log('Token     :', name, `(${sym})`);
    console.log('Decimals  :', dec);
    console.log('My Balance:', bal.toLocaleString(undefined, { maximumFractionDigits: 6 }), sym);
  } catch (e) {
    console.error('CHECK FAILED:', e);
    process.exit(1);
  }
})();
