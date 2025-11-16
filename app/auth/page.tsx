'use client';

import { useState, useEffect } from "react";
import { SignInWithB3, useB3, useAccountWallet, B3DynamicModal } from "@b3dotfun/sdk/global-account/react";

// Get chain configuration from environment variables
const getB3Chain = () => {
  return {
    id: Number(process.env.NEXT_PUBLIC_B3_CHAIN_ID) || 8333,
    name: process.env.NEXT_PUBLIC_B3_CHAIN_NAME || "B3",
    nativeCurrency: { 
      name: "Ether", 
      symbol: "ETH", 
      decimals: 18 
    },
    rpc: process.env.NEXT_PUBLIC_B3_RPC_URL || "https://mainnet-rpc.b3.fun",
  };
};

function AuthStatus({ userEmail }: { userEmail?: string | null }) {
  const { account, user } = useB3();
  const { wallet, address, ensName } = useAccountWallet();

  if (!account) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Authentication Status</h2>
        <p className="text-gray-600">Please sign in to view your account information</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">Authentication Status</h2>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-500">User Information</h3>
          <div className="mt-2 space-y-2">
            {user?.username && (
              <p className="text-lg">
                <span className="font-medium">Welcome, </span>
                <span className="font-semibold">{user.username}</span>
              </p>
            )}
            {(user?.email || userEmail) ? (
              <p className="text-gray-600">
                <span className="font-medium">Email: </span>
                {user?.email || userEmail}
              </p>
            ) : (
              <p className="text-gray-500 text-sm italic">
                Email not available (some providers like X/Twitter don't provide email)
              </p>
            )}
            {user?.telNumber && (
              <p className="text-gray-600">
                <span className="font-medium">Phone: </span>
                {user.telNumber}
              </p>
            )}
            {user?.avatar && (
              <img
                src={user.avatar}
                alt="Profile"
                className="mt-2 h-16 w-16 rounded-full"
              />
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-sm font-medium text-gray-500">Account Information</h3>
          <div className="mt-2 space-y-2">
            <p className="font-mono text-sm break-all">
              <span className="font-medium">Address: </span>
              {account.address}
            </p>
            {address && address !== account.address && (
              <p className="font-mono text-sm break-all">
                <span className="font-medium">Wallet Address: </span>
                {address}
              </p>
            )}
            {ensName && (
              <p className="text-sm">
                <span className="font-medium">ENS Name: </span>
                {ensName}
              </p>
            )}
          </div>
        </div>

        {wallet?.meta?.icon && (
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Connected Wallet</h3>
            <div className="flex items-center gap-3">
              <img
                src={wallet.meta.icon}
                alt="Wallet icon"
                className="h-8 w-8 rounded"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuthPage() {
  const { account, user } = useB3();
  const [authError, setAuthError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const b3Chain = getB3Chain();
  const partnerId = process.env.NEXT_PUBLIC_B3_PARTNER_ID;

  useEffect(() => {
    // Try to get email from user object when it updates
    if (user?.email) {
      setUserEmail(user.email);
    }
  }, [user]);

  if (!partnerId) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Configuration Error</h2>
          <p className="text-red-600">NEXT_PUBLIC_B3_PARTNER_ID is not set in environment variables</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="mb-4 text-2xl font-bold">B3 Authentication</h1>
          <p className="mb-6 text-gray-600">
            Sign in with Google, Discord, or X (Twitter) to get started
          </p>
          
          <div className="flex justify-center">
            <B3DynamicModal />
            <SignInWithB3
              chain={b3Chain}
              partnerId={partnerId}
              buttonText={account ? "Switch Account" : "Sign in with B3"}
              withLogo={true}
              onLoginSuccess={(globalAccount) => {
                console.log("Login successful:", globalAccount);
              }}
              onError={async (error) => {
                setAuthError(error.message);
                console.error("Authentication failed:", error);
              }}
            />
          </div>

          {authError && (
            <div className="mt-4 rounded-md bg-red-50 border border-red-200 p-4">
              <p className="text-sm font-medium text-red-800">
                Authentication failed: {authError}
              </p>
            </div>
          )}
        </div>

        <AuthStatus userEmail={userEmail} />
      </div>
    </div>
  );
}
