import { ethers } from "ethers";
import * as dotenv from "dotenv";
import recipients from "../recipients.json";

dotenv.config();

const RPC_URL = "https://rpc.testnet.fluent.xyz/";
const CHAIN_ID = 20994;
const CONTRACT_ADDRESS = "0x9Bd4fccC2909D1f04063Bb9A210Cb73c84009131";
const PRIVATE_KEY = process.env.PRIVATE_KEY as string;

// Max number of recipients per transaction
const BATCH_SIZE = 250;

if (!PRIVATE_KEY) {
  throw new Error("Missing PRIVATE_KEY in .env");
}

async function main() {
  // Amount per recipient in ETH as first CLI arg
  const amountEth = process.argv[2];
  if (!amountEth) {
    console.error("Usage: pnpm disperse <amount-per-recipient-in-ETH>");
    process.exit(1);
  }

  const provider = new ethers.JsonRpcProvider(RPC_URL, CHAIN_ID);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const abi = [
    "function disperse(address[] recipients, uint256 amount) external payable"
  ];

  const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, wallet);

  const amountWei = ethers.parseEther(amountEth);

  console.log(`Sending ${amountEth} ETH to each of ${recipients.length} recipients in batches of ${BATCH_SIZE}...`);

  for (let startIndex = 0; startIndex < recipients.length; startIndex += BATCH_SIZE) {
    const batchRecipients = recipients.slice(startIndex, startIndex + BATCH_SIZE);
    const batchValue = amountWei * BigInt(batchRecipients.length);

    console.log(`Submitting batch ${Math.floor(startIndex / BATCH_SIZE) + 1} with ${batchRecipients.length} recipients...`);
    const tx = await contract.disperse(batchRecipients, amountWei, {
      value: batchValue
    });
    console.log("Transaction submitted: " + tx.hash);
    await tx.wait();
    console.log("Batch complete");
  }

  console.log("All batches complete");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
}); 