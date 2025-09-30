// scripts/mint_bulk.js
require("dotenv").config();
const TronWeb = require("tronweb");

const fullHost = process.env.NILE_FULLHOST || "https://api.nileex.io";
const pk = process.env.DEPLOYER_PRIVATE_KEY;
const Z = process.env.ZVOLT_ADDR; // base58

if (!pk || !Z) {
  console.error("Missing DEPLOYER_PRIVATE_KEY or ZVOLT_ADDR in .env");
  process.exit(1);
}

// Minimal ABI
const zAbi = [
  { name: "decimals", inputs: [], outputs: [{ type: "uint8" }], stateMutability: "view", type: "function" },
  { name: "symbol", inputs: [], outputs: [{ type: "string" }], stateMutability: "view", type: "function" },
  { name: "mint", inputs: [{ name: "to", type: "address" }, { name: "amount", type: "uint256" }], outputs: [], stateMutability: "nonpayable", type: "function" },
];

function parseArgs() {
  // Usage: node scripts/mint_bulk.js 100 Txxx1 Txxx2 ...
  const [, , amountStr, ...recips] = process.argv;
  if (!amountStr || recips.length === 0) {
    console.log("Usage: node scripts/mint_bulk.js <amount_ZVOLT_each> <addr1> <addr2> ...");
    process.exit(1);
  }
  const amount = Number(amountStr);
  if (!Number.isFinite(amount) || amount <= 0) {
    console.error("Invalid amount.");
    process.exit(1);
  }
  return { amount, recips };
}

(async () => {
  const { amount, recips } = parseArgs();
  const tw = new TronWeb({ fullHost, privateKey: pk });
  const z = await tw.contract(zAbi, Z);
  const [dec, sym] = await Promise.all([z.decimals().call(), z.symbol().call()]);
  const unit = 10n ** BigInt(dec);
  const amt = (BigInt(Math.round(amount)) * unit).toString();

  console.log(`Minting ${amount} ${sym} to ${recips.length} address(es)…`);
  for (const to of recips) {
    try {
      const txid = await z.mint(to, amt).send();
      console.log(`✓ ${to} ← ${amount} ${sym} | tx: ${txid} (https://nile.tronscan.org/#/transaction/${txid})`);
    } catch (e) {
      console.error(`✗ ${to} failed:`, e?.message ?? e);
    }
  }
})();
