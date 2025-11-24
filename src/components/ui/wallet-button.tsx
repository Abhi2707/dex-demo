import React from "react";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

const WalletButton = ({ connectedAccount, onConnectClick, onDisconnectClick }) => {
  return (
    <>
      {connectedAccount ? (
        <Button
          onClick={onDisconnectClick}
          className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
        >
          <Wallet className="mr-2 h-4 w-4" />
          Disconnect Wallet
        </Button>
      ) : (
        <Button
          onClick={onConnectClick}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
        >
          <Wallet className="mr-2 h-4 w-4" />
          Connect Wallet
        </Button>
      )}
    </>
  );
};

export default WalletButton;
