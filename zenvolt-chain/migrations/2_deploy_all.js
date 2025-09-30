const ZVoltRewards = artifacts.require('ZVoltRewards');
const CarbonBadge  = artifacts.require('CarbonBadge');
const PRERegistry  = artifacts.require('PRERegistry');

module.exports = async function (deployer) {
  await deployer.deploy(ZVoltRewards);
  await deployer.deploy(CarbonBadge);
  await deployer.deploy(PRERegistry);

  const z = await ZVoltRewards.deployed();
  const b = await CarbonBadge.deployed();
  const p = await PRERegistry.deployed();

  console.log('ZVoltRewards:', z.address);
  console.log('CarbonBadge :', b.address);
  console.log('PRERegistry :', p.address);
};
