import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export function DepositService() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [showQR, setShowQR] = useState(false);
  const accountNumber = "1234567890";

  const quickAmounts = [50, 100, 200, 500];

  const generateQRData = () => {
    return JSON.stringify({
      account: accountNumber,
      amount: parseFloat(amount),
      type: "deposit",
    });
  };

  const handleGenerateQR = () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    setShowQR(true);
  };

  const handleSave = () => {
    // Simulate saving QR code
    alert("QR Code saved to gallery!");
  };

  const handleShare = () => {
    // Simulate sharing
    if (navigator.share) {
      navigator
        .share({
          title: "Deposit QR Code",
          text: `Deposit $${amount} to account ${accountNumber}`,
        })
        .catch(() => {});
    } else {
      alert("Share feature not available");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-white">Deposit Money</h1>
      </div>

      <div className="p-6">
        {!showQR ? (
          <div className="space-y-6">
            <div className="bg-accent/30 p-6 rounded-2xl text-center">
              <p className="text-sm text-muted-foreground mb-2">
                Deposit to Account
              </p>
              <p className="text-lg font-medium">{accountNumber}</p>
            </div>

            <div>
              <label className="block text-sm mb-2">Deposit Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl">
                  $
                </span>
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-12 pr-4 py-4 text-3xl bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-3">Quick Amount</label>
              <div className="grid grid-cols-4 gap-3">
                {quickAmounts.map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount.toString())}
                    className="py-3 bg-card hover:bg-primary hover:text-white rounded-xl border border-border transition-colors"
                  >
                    ${quickAmount}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondary/30 p-4 rounded-xl">
              <p className="text-sm">
                Generate a QR code to receive deposits. Share the QR code with
                others to deposit money into your account.
              </p>
            </div>

            <button
              onClick={handleGenerateQR}
              className="w-full py-4 bg-primary text-primary-foreground rounded-xl"
            >
              Generate QR Code
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl mb-2">Deposit QR Code</h2>
              <p className="text-muted-foreground">
                Scan this QR code to deposit
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex justify-center mb-6">
                <QRCodeSVG
                  value={generateQRData()}
                  size={250}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="space-y-3 text-center">
                <div className="bg-accent/30 p-4 rounded-xl">
                  <p className="text-sm text-muted-foreground mb-1">Amount</p>
                  <p className="text-2xl font-medium text-primary">
                    ${parseFloat(amount).toFixed(2)}
                  </p>
                </div>
                <div className="bg-accent/30 p-3 rounded-xl">
                  <p className="text-sm text-muted-foreground mb-1">Account</p>
                  <p className="font-medium">{accountNumber}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 py-3 bg-card border border-border rounded-xl flex items-center justify-center gap-2 hover:bg-accent"
              >
                <Download className="w-5 h-5" />
                Save
              </button>
              <button
                onClick={handleShare}
                className="flex-1 py-3 bg-card border border-border rounded-xl flex items-center justify-center gap-2 hover:bg-accent"
              >
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>

            <button
              onClick={() => {
                setShowQR(false);
                setAmount("");
              }}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl"
            >
              Generate New QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
