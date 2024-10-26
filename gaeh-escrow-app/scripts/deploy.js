const hre = require("hardhat");

async function main() {
    const GAEHTrustlessEscrow = await hre.ethers.getContractFactory("GAEHTrustlessEscrow");
    GAEHTrustlessEscrow.deploy()
        .then((escrow) => {
            console.log("GAEHTrustlessEscrow deployed to:", escrow.address);
        })
        .catch((error) => {
            console.error("Error during deployment:", error);
        });
}

main().catch((error) => {
    console.error("Main script error:", error);
    process.exitCode = 1;
});
