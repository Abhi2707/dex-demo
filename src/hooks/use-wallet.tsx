import { useState } from "react";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export function useWallet() {
  const [isWalletOpen, setWalletOpen] = useState(false);
  const [connectedAccount, setConnectedAccount] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const openWalletModal = () => setWalletOpen(true);
  const closeWalletModal = () => setWalletOpen(false);

  const connectMetaMask = async () => {
    if (!window.ethereum) {
      setErrorMsg("MetaMask not installed. Please install it.");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setConnectedAccount(accounts[0]);
      setErrorMsg("");

      // Optional: store for reconnect
      localStorage.setItem("connectedAccount", accounts[0]);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect wallet.");
    }
  };

  const disconnectMetaMask = () => {
    // Clear app state
    setConnectedAccount(null);

    // Remove from storage
    localStorage.removeItem("connectedAccount");

    // Close modal
    setWalletOpen(false);
  };

  return {
    isWalletOpen,
    openWalletModal,
    closeWalletModal,
    connectedAccount,
    connectMetaMask,
    disconnectMetaMask,
    errorMsg,
  };
}
