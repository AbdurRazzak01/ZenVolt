// scripts/check_badge.js
require('dotenv').config();
const TronWeb = require('tronweb');

(async () => {
  const fullHost = process.env.NILE_FULLHOST || 'https://api.nileex.io';
  const pk = process.env.DEPLOYER_PRIVATE_KEY;
  const badgeAddr = process.env.BADGE_ADDR;
  if (!badgeAddr) throw new Error('BADGE_ADDR missing in .env');

  const tw = new TronWeb({ fullHost, privateKey: pk });
  const me = tw.address.fromPrivateKey(pk);
  const abi = [
    {"name":"name","inputs":[],"outputs":[{"type":"string"}],"stateMutability":"view","type":"function"},
    {"name":"symbol","inputs":[],"outputs":[{"type":"string"}],"stateMutability":"view","type":"function"},
    {"name":"balanceOf","inputs":[{"name":"owner","type":"address"}],"outputs":[{"type":"uint256"}],"stateMutability":"view","type":"function"}
  ];
  const b = await tw.contract(abi, badgeAddr);
  const [name, sym, bal] = await Promise.all([b.name().call(), b.symbol().call(), b.balanceOf(me).call()]);
  console.log({ name, sym, myBadgeCount: String(bal) });
})();
