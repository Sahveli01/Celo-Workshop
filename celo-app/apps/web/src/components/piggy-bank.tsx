"use client";

import React, { useEffect, useState } from "react";
import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt } from "wagmi";
import { formatEther } from "viem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/contract-config";

export default function PiggyBankApp() {
  const [mounted, setMounted] = useState(false);

  // Next.js hydration hatasını önlemek için
  useEffect(() => {
    setMounted(true);
  }, []);

  // Use wagmi hooks - they're safe now that WalletProvider always provides context
  const { address, isConnected } = useAccount();

  // 1. KUMBARA BAKİYESİNİ OKUMA (Read Contract)
  const { data: balanceData, refetch } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: CONTRACT_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: mounted && !!address && !!CONTRACT_ADDRESS && CONTRACT_ADDRESS !== "0xYOUR_DEPLOYED_CONTRACT_ADDRESS_HERE",
    },
  });

  // 2. KUMBARAYA PARA ATMA (Write Contract)
  const { data: hash, writeContract, isPending } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  // İşlem başarılı olduğunda bakiyeyi güncelle
  useEffect(() => {
    if (isSuccess) {
      refetch();
    }
  }, [isSuccess, refetch]);

  const handleMint = () => {
    if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0xYOUR_DEPLOYED_CONTRACT_ADDRESS_HERE") {
      alert("Lütfen önce kontrat adresini yapılandırın!");
      return;
    }

    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: CONTRACT_ABI,
      functionName: "depositToPiggyBank",
    });
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      {/* HEADER & WALLET CONNECT */}
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">🐖 Kripto Kumbara</h1>
        <ConnectButton showBalance={false} />
      </div>

      {/* MAIN CARD */}
      <Card className="w-full max-w-md shadow-xl border border-gray-100">
        <CardHeader>
          {/* Durum Göstergesi */}
          <div className="text-center mb-4">
            <CardDescription className="text-gray-500 text-sm uppercase tracking-wide font-semibold mb-2">
              Mevcut Birikim
            </CardDescription>
            <div className="text-4xl font-extrabold text-green-600 mt-2">
              {balanceData ? formatEther(balanceData as bigint) : "0"}{" "}
              <span className="text-lg text-gray-400">SAVE</span>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {isConnected ? (
            <div className="space-y-4">
              {/* Input (Prompt isteği: "specify that they want to mint one token") */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Eklenecek Tutar
                </label>
                <input
                  type="text"
                  value="1 SAVE Token"
                  disabled
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed focus:outline-none"
                />
              </div>

              {/* Action Button */}
              <Button
                onClick={handleMint}
                disabled={isPending || isConfirming || !CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0xYOUR_DEPLOYED_CONTRACT_ADDRESS_HERE"}
                className={`w-full py-4 rounded-lg font-bold text-white transition-all transform active:scale-95 ${
                  isPending || isConfirming
                    ? "bg-gray-400 cursor-wait"
                    : "bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-green-500/30"
                }`}
              >
                {isPending || isConfirming ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    İşleniyor...
                  </span>
                ) : (
                  "Kumbaraya At 💰"
                )}
              </Button>

              {isSuccess && (
                <p className="text-center text-green-600 text-sm mt-2 animate-pulse">
                  ✅ Başarıyla eklendi!
                </p>
              )}

              {(!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0xYOUR_DEPLOYED_CONTRACT_ADDRESS_HERE") && (
                <p className="text-center text-amber-600 text-sm mt-2">
                  ⚠️ Lütfen kontrat adresini yapılandırın (.env dosyasında NEXT_PUBLIC_CONTRACT_ADDRESS)
                </p>
              )}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
              <p className="text-gray-500">Lütfen başlamak için cüzdanınızı bağlayın.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-8 text-center text-gray-400 text-xs">
        Celo Sepolia Testnet üzerinde çalışır.
      </div>
    </div>
  );
}

