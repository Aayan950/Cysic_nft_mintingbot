# NFT Minting Bot

A Node.js script that lets you mint NFTs directly from a smart contract (SeaDrop-style or ERC721) without using a website.

## 🚀 Features
- Uses ethers.js
- Customizable via `.env`
- Works with any contract exposing a mint function
- Supports whitelist or public sales

## 📦 Setup
1. Clone the repo
2. Run `npm install`
3. Create a `.env` file:# Cysic_nft_mintingbot
This project made for just fun and our Main topic is in this project how mint Faster than anyone 

RPC_URL=your_rpc_url PRIVATE_KEY=your_private_key CONTRACT_ADDRESS=contract_address_here MINT_PRICE=0.0 QUANTITY=1

4. Start the bot:
```bash
node index.js
