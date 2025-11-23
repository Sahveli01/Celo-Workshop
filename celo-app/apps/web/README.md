# Celo Piggy Bank - Web App

This is the Next.js web application for the Celo Piggy Bank (Kripto Kumbara) dApp.

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the `apps/web` directory:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourDeployedContractAddress
   ```

3. **Get a WalletConnect Project ID:**
   - Visit https://cloud.walletconnect.com
   - Create a free account and project
   - Copy your Project ID to `.env.local`

4. **Deploy the contract:**
   ```bash
   cd ../hardhat
   pnpm deploy:celo-sepolia  # or deploy:celo for mainnet
   ```
   Copy the deployed contract address and add it to `.env.local`

5. **Start the development server:**
   ```bash
   pnpm dev
   ```

6. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Features

- 🐖 **Piggy Bank Interface**: Beautiful Turkish UI for saving tokens
- 💰 **Deposit Tokens**: Mint 1 SAVE token per deposit
- 📊 **View Balance**: See your current SAVE token balance
- 🔗 **Wallet Integration**: Connect with RainbowKit (supports MetaMask, WalletConnect, etc.)
- 🌐 **Celo Network**: Works on Celo Mainnet and Sepolia Testnet

## 🛠️ Configuration

### Contract Address

Update the contract address in one of two ways:

1. **Environment Variable (Recommended):**
   ```env
   NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
   ```

2. **Direct in Code:**
   Edit `src/lib/contract-config.ts`:
   ```typescript
   export const CONTRACT_ADDRESS = "0xYourContractAddress";
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main page (uses PiggyBankApp)
│   └── layout.tsx        # Root layout with wallet provider
├── components/
│   ├── piggy-bank.tsx    # Main Piggy Bank component
│   ├── connect-button.tsx # Wallet connect button
│   ├── wallet-provider.tsx # Wallet provider setup
│   └── ui/               # shadcn/ui components
└── lib/
    ├── contract-config.ts # Contract ABI and address
    └── utils.ts          # Utility functions
```

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Wallet**: RainbowKit + Wagmi
- **Blockchain**: Celo (via Viem)

## 🌐 Networks

The app is configured to work with:
- **Celo Mainnet** (Chain ID: 42220)
- **Celo Sepolia Testnet** (Chain ID: 11142220)

Make sure your wallet is connected to the correct network before using the app.

