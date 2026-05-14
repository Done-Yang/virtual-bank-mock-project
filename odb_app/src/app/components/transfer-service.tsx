import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Search, Check } from "lucide-react";

export function TransferService() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [transferData, setTransferData] = useState({
    fromAccount: "1234567890",
    toAccount: "",
    amount: "",
    description: "",
  });

  const recentContacts = [
    { name: "John Doe", account: "9876543210" },
    { name: "Jane Smith", account: "5555555555" },
    { name: "Bob Johnson", account: "1111111111" },
  ];

  const handleNext = () => {
    if (step === 1 && !transferData.toAccount) {
      alert("Please select or enter a receiver account");
      return;
    }
    if (step === 2 && (!transferData.amount || parseFloat(transferData.amount) <= 0)) {
      alert("Please enter a valid amount");
      return;
    }
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleTransfer = () => {
    // Process transfer
    const account = JSON.parse(localStorage.getItem("account") || "{}");
    const newBalance = account.balance - parseFloat(transferData.amount);
    
    if (newBalance < 0) {
      alert("Insufficient balance");
      return;
    }

    localStorage.setItem(
      "account",
      JSON.stringify({ ...account, balance: newBalance })
    );

    // Add to history
    const history = JSON.parse(localStorage.getItem("history") || "[]");
    history.unshift({
      type: "transfer",
      amount: -parseFloat(transferData.amount),
      to: transferData.toAccount,
      description: transferData.description,
      date: new Date().toISOString(),
      status: "completed",
    });
    localStorage.setItem("history", JSON.stringify(history));

    setStep(4);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-white">Transfer Money</h1>
      </div>

      {/* Progress */}
      <div className="px-6 py-4 bg-secondary/30">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  s <= step
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s < step ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-12 h-1 ${
                    s < step ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Step 1: Select Receiver */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg mb-4">Enter Account Number</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={transferData.toAccount}
                  onChange={(e) =>
                    setTransferData({ ...transferData, toAccount: e.target.value })
                  }
                  placeholder="Search or enter account number"
                  className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <h2 className="text-lg mb-4">Recent Contacts</h2>
              <div className="space-y-2">
                {recentContacts.map((contact) => (
                  <button
                    key={contact.account}
                    onClick={() =>
                      setTransferData({
                        ...transferData,
                        toAccount: contact.account,
                      })
                    }
                    className={`w-full p-4 rounded-xl text-left transition-colors ${
                      transferData.toAccount === contact.account
                        ? "bg-primary text-white"
                        : "bg-card hover:bg-accent"
                    }`}
                  >
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm opacity-75">{contact.account}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Enter Amount */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-accent/30 p-6 rounded-2xl">
              <p className="text-sm text-muted-foreground mb-2">From</p>
              <p className="font-medium mb-4">{transferData.fromAccount}</p>
              <div className="w-full h-px bg-border mb-4"></div>
              <p className="text-sm text-muted-foreground mb-2">To</p>
              <p className="font-medium">{transferData.toAccount}</p>
            </div>

            <div>
              <label className="block text-sm mb-2">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">
                  $
                </span>
                <input
                  type="number"
                  step="0.01"
                  value={transferData.amount}
                  onChange={(e) =>
                    setTransferData({ ...transferData, amount: e.target.value })
                  }
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-4 text-2xl bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">
                Description (Optional)
              </label>
              <textarea
                value={transferData.description}
                onChange={(e) =>
                  setTransferData({
                    ...transferData,
                    description: e.target.value,
                  })
                }
                placeholder="Add a note..."
                rows={3}
                className="w-full px-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl text-center mb-6">Confirm Transfer</h2>

            <div className="bg-card p-6 rounded-2xl space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">From</span>
                <span className="font-medium">{transferData.fromAccount}</span>
              </div>
              <div className="w-full h-px bg-border"></div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span className="font-medium">{transferData.toAccount}</span>
              </div>
              <div className="w-full h-px bg-border"></div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="text-2xl font-medium text-primary">
                  ${parseFloat(transferData.amount).toFixed(2)}
                </span>
              </div>
              {transferData.description && (
                <>
                  <div className="w-full h-px bg-border"></div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Description</span>
                    <span className="font-medium text-right max-w-[60%]">
                      {transferData.description}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="bg-accent p-4 rounded-xl">
              <p className="text-sm text-center">
                Please review the details carefully before confirming the
                transfer.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="text-center space-y-6 py-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl mb-2">Transfer Successful!</h2>
              <p className="text-muted-foreground">
                Your money has been transferred successfully
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-medium text-green-600">
                  ${parseFloat(transferData.amount).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span className="font-medium">{transferData.toAccount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/")}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl"
            >
              Back to Home
            </button>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 4 && (
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 py-3 bg-muted text-foreground rounded-xl"
              >
                Back
              </button>
            )}
            <button
              onClick={step === 3 ? handleTransfer : handleNext}
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl"
            >
              {step === 3 ? "Confirm & Transfer" : "Next"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
