import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } 
  from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

const WalletModal = ({
  isOpen,
  onClose,
  connectMetaMask,
  connectedAccount,
  errorMsg,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-slate-800 text-white">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription className="text-slate-400">
            Select a wallet to connect
          </DialogDescription>
        </DialogHeader>

        {/* Wallet not connected */}
        {!connectedAccount && (
          <div className="space-y-3 mt-4">
            <Button
              onClick={connectMetaMask}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black flex items-center justify-center gap-2"
            >
              <img 
              src="/metamask_logo.png" 
              alt="MetaMask" 
              className="w-5 h-5"
              />
              MetaMask
            </Button>

            {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}
          </div>
        )}

        {/* Wallet connected */}
        {connectedAccount && (
          <div className="mt-4 bg-slate-800/50 p-4 rounded">
            <p className="text-slate-300 text-sm">Connected Address:</p>
            <p className="text-green-400 font-semibold text-lg">
              {connectedAccount.slice(0, 6)}...{connectedAccount.slice(-4)}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default WalletModal;
