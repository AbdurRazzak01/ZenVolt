// scripts/seed_atts.js
require("dotenv").config();
const TronWeb = require("tronweb");

const fullHost = process.env.NILE_FULLHOST || "https://api.nileex.io";
const pk = process.env.DEPLOYER_PRIVATE_KEY;
const PRE = process.env.PRE_ADDR; // base58

if (!pk || !PRE) {
  console.error("Missing DEPLOYER_PRIVATE_KEY or PRE_ADDR in .env");
  process.exit(1);
}

// Ensure 0x prefix for bytes-like values
const ensure0x = (h) => (typeof h === "string" && h.startsWith("0x") ? h : "0x" + h);

const preAbi = [
  {
    name: "addAttestation",
    inputs: [
      { name: "dataHash", type: "bytes32" },
      { name: "uri", type: "string" },
      { name: "savedKg", type: "uint256" },
      { name: "orgId", type: "bytes32" },
      { name: "vehicleId", type: "bytes32" },
      { name: "modelVersion", type: "string" },
      { name: "timestamp", type: "uint256" },
    ],
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

function arg(key, def) {
  const idx = process.argv.indexOf(key);
  if (idx >= 0 && process.argv[idx + 1]) return process.argv[idx + 1];
  return def;
}
const COUNT = Number(arg("--count", "12"));
const ORG = arg("--org", "ACME");
const VEH_PREFIX = arg("--vehPrefix", "VIN");
const MODEL = arg("--model", "v1.0.0");

function rint(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

(async () => {
  const tw = new TronWeb({ fullHost, privateKey: pk });
  const pre = await tw.contract(preAbi, PRE);

  console.log(`Seeding ${COUNT} PRE attestations…`);
  for (let i = 0; i < COUNT; i++) {
    const savedKg = rint(5, 50);
    const daysAgo = rint(0, 14);
    const timestamp = Math.floor(Date.now() / 1000) - daysAgo * 86400;

    const vehicleIdStr = `${VEH_PREFIX}-${1000 + i}`;
    const orgIdStr = ORG;

    const payload = { org: orgIdStr, vehicle: vehicleIdStr, savedKg, modelVersion: MODEL, timestamp };
    const dataJson = JSON.stringify(payload);

    // Use sha3 WITH 0x prefix
    const dataHash = ensure0x(tw.sha3(dataJson));
    const orgId = ensure0x(tw.sha3(orgIdStr));
    const vehicleId = ensure0x(tw.sha3(vehicleIdStr));

    const uri = `https://demo.zenvolt.ai/att/${dataHash.slice(2)}.json`;

    try {
      const tx = await pre.addAttestation(dataHash, uri, savedKg, orgId, vehicleId, MODEL, timestamp).send();
      console.log(`✓ ${vehicleIdStr} +${savedKg}kg | tx: ${tx} (https://nile.tronscan.org/#/transaction/${tx})`);
    } catch (e) {
      console.error("✗ attestation failed:", e?.reason || e?.message || e);
    }
  }
  console.log("Done.");
})();
