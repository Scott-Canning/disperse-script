# Disperse Script

Send the **same** amount of ETH to many wallets in a single transaction via the on-chain **Disperse** contract.

Contract on Fluent testnet (chain 20994):
```
0x9Bd4fccC2909D1f04063Bb9A210Cb73c84009131
```

---

## Requirements

* Node 18 or newer
* [pnpm](https://pnpm.io/) package manager `(curl -fsSL https://get.pnpm.io/install.sh | sh)`
* A funded private key on Fluent **testnet**

---

## Setup

```bash
# clone / download this repo, then
pnpm install                # installs deps

cp .env.example .env        # create env file (or edit .env directly)
# put your PRIVATE_KEY=... in .env (never commit this!)

# edit recipients.json with one address per line, e.g.
# [
#   "0x1234...",
#   "0xabcd..."
# ]
```

---

## Usage

```bash
# syntax
pnpm run disperse <amountPerRecipientInETH>

# example ‑ send **0.005** ETH to every address in recipients.json
pnpm run disperse 0.005
```

* `amountPerRecipientInETH` must be given in **ETH** (not wei). The script converts it to wei internally.
* The script computes `amountWei * recipients.length` and supplies it as the transaction `value`.
* On success it prints the transaction hash then waits for confirmation.

---

## Gas / Fees

The total gas cost is determined by the number of recipients. Ensure your wallet holds enough test ETH to cover both the transfers **and** the gas.

---

## Troubleshooting

* **Unknown file extension ".ts"** – make sure you are running the bundled `disperse` script (`pnpm run disperse ...`) and not `node src/disperse.ts` directly.
* **Missing PRIVATE_KEY** – verify `.env` contains `PRIVATE_KEY=0x...` and that the key is funded.

---

## Security Notice

* **Never hard-code private keys**; always use environment variables.
* This repository is for demonstration/testing on Fluent **testnet**. Review and adapt before using on mainnet. 