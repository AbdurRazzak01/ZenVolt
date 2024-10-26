import { ethers } from "ethers";
import escrowABI from "./GAEHTrustlessEscrow.json";

const escrowAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";

export async function createEscrow(seller, amount) {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const escrowContract = new ethers.Contract(escrowAddress, escrowABI, signer);
    const tx = await escrowContract.createEscrow(seller, ethers.utils.parseEther(amount));
    await tx.wait();
}

export async function verifyInsurance(escrowId) {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const escrowContract = new ethers.Contract(escrowAddress, escrowABI, signer);
    const tx = await escrowContract.verifyInsurance(escrowId);
    await tx.wait();
}

// Add other verification and release functions similarly
