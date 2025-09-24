require("dotenv").config();
const { ethers } = require("ethers");

// Load ENV variables
const RPC_URL = process.env.RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// Setup provider & wallet
const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// Contract ABI (SeaDrop example, you can edit later)
const abi = [
  "function mintSeaDrop(address minter, uint256 quantity) external payable"
];
const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, wallet);

async function mint() {
  try {
    console.log("🚀 Starting mint...");

    const tx = await contract.mintSeaDrop(
      wallet.address,
      process.env.QUANTITY,
      { 
        value: ethers.utils.parseEther(process.env.MINT_PRICE),
        gasLimit: 200000
      }
    );

    console.log("✅ Transaction sent:", tx.hash);

    const receipt = await tx.wait();
    console.log("🎉 Mint successful:", receipt.transactionHash);

  } catch (err) {
    console.error("❌ Mint failed:", err);
  }
}

mint();
