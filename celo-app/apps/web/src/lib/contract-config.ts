// Contract configuration for SavingsToken
// Update CONTRACT_ADDRESS after deploying to your network

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0xYOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";

// ABI for SavingsToken contract (minimal version with only needed functions)
export const CONTRACT_ABI = [
  {
    inputs: [],
    name: "depositToPiggyBank",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "account",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
] as const;

