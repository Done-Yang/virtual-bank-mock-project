import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, Upload } from "lucide-react";

export function LoanService() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loanData, setLoanData] = useState({
    amount: "",
    purpose: "",
    documentation: "",
    acceptTerms: false,
  });

  const paymentHistory = [
    { month: "February 2026", amount: 500, status: "Paid", date: "Feb 28" },
    { month: "January 2026", amount: 500, status: "Paid", date: "Jan 28" },
    { month: "December 2025", amount: 500, status: "Paid", date: "Dec 28" },
  ];

  const handleNext = () => {
    if (step === 1 && (!loanData.amount || parseFloat(loanData.amount) <= 0)) {
      alert("Please enter a valid loan amount");
      return;
    }
    if (step === 2 && !loanData.purpose) {
      alert("Please provide a purpose for the loan");
      return;
    }
    if (step === 5 && !loanData.acceptTerms) {
      alert("Please accept the terms and conditions");
      return;
    }
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const handleSubmitLoan = () => {
    // Add loan to history
    const history = JSON.parse(localStorage.getItem("history") || "[]");
    history.unshift({
      type: "loan",
      amount: parseFloat(loanData.amount),
      purpose: loanData.purpose,
      date: new Date().toISOString(),
      status: "pending",
    });
    localStorage.setItem("history", JSON.stringify(history));
    setStep(6);
  };

  const calculateMonthlyPayment = () => {
    const amount = parseFloat(loanData.amount);
    const months = 12;
    const interestRate = 0.05; // 5% annual interest
    const totalWithInterest = amount * (1 + interestRate);
    return (totalWithInterest / months).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-white">Loan Request</h1>
      </div>

      {/* Progress */}
      <div className="px-6 py-4 bg-secondary/30">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                s <= step
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {s < step ? <Check className="w-4 h-4" /> : s}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Step 1: Loan Amount */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl mb-2">How much do you need?</h2>
              <p className="text-muted-foreground mb-6">
                Enter the loan amount you wish to request
              </p>
            </div>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl">
                $
              </span>
              <input
                type="number"
                step="100"
                value={loanData.amount}
                onChange={(e) =>
                  setLoanData({ ...loanData, amount: e.target.value })
                }
                placeholder="0.00"
                className="w-full pl-12 pr-4 py-4 text-3xl bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm mb-3">Quick Amount</label>
              <div className="grid grid-cols-3 gap-3">
                {[1000, 5000, 10000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() =>
                      setLoanData({ ...loanData, amount: amount.toString() })
                    }
                    className="py-3 bg-card hover:bg-primary hover:text-white rounded-xl border border-border transition-colors"
                  >
                    ${amount.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-accent/30 p-4 rounded-xl">
              <p className="text-sm">
                Maximum loan amount: <span className="font-medium">$50,000</span>
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Purpose */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl mb-2">Purpose of Loan</h2>
              <p className="text-muted-foreground mb-6">
                Tell us why you need this loan
              </p>
            </div>

            <textarea
              value={loanData.purpose}
              onChange={(e) =>
                setLoanData({ ...loanData, purpose: e.target.value })
              }
              placeholder="E.g., Business expansion, Home renovation, Education..."
              rows={6}
              className="w-full px-4 py-3 bg-card rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <div className="space-y-2">
              <p className="text-sm font-medium">Common Purposes:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Business",
                  "Education",
                  "Medical",
                  "Home Renovation",
                  "Wedding",
                ].map((purpose) => (
                  <button
                    key={purpose}
                    onClick={() =>
                      setLoanData({ ...loanData, purpose: purpose })
                    }
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm hover:bg-primary hover:text-white transition-colors"
                  >
                    {purpose}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Documentation */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl mb-2">Upload Documents</h2>
              <p className="text-muted-foreground mb-6">
                Please provide supporting documentation
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Proof of Income",
                "Bank Statements",
                "Identity Document",
                // "Address Proof",
              ].map((doc) => (
                <div key={doc} className="border-2 border-dashed border-border rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium mb-1">{doc}</p>
                      <p className="text-sm text-muted-foreground">
                        PDF, JPG, PNG (Max 5MB)
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        setLoanData({ ...loanData, documentation: "uploaded" })
                      }
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Payment History */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl mb-2">Payment History</h2>
              <p className="text-muted-foreground mb-6">
                Your recent loan payment history
              </p>
            </div>

            <div className="bg-card rounded-xl p-4 space-y-3">
              {paymentHistory.map((payment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between pb-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium">{payment.month}</p>
                    <p className="text-sm text-muted-foreground">
                      {payment.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${payment.amount}</p>
                    <p className="text-sm text-green-600">{payment.status}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
              <p className="text-sm text-green-700">
                ✓ Good payment history! You're eligible for loan approval.
              </p>
            </div>
          </div>
        )}

        {/* Step 5: Terms */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl mb-2">Loan Terms</h2>
              <p className="text-muted-foreground mb-6">
                Review your loan details and terms
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Loan Amount</span>
                <span className="font-medium text-lg">
                  ${parseFloat(loanData.amount).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Interest Rate</span>
                <span className="font-medium">5% per year</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Loan Period</span>
                <span className="font-medium">12 months</span>
              </div>
              <div className="w-full h-px bg-border"></div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monthly Payment</span>
                <span className="font-medium text-xl text-primary">
                  ${calculateMonthlyPayment()}
                </span>
              </div>
            </div>

            <div className="bg-accent/30 p-4 rounded-xl">
              <h3 className="font-medium mb-2">Terms & Conditions</h3>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• You must make monthly payments on time</li>
                <li>• Late payments may incur additional fees</li>
                <li>• Early repayment is allowed without penalty</li>
                <li>• Loan approval is subject to credit verification</li>
              </ul>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={loanData.acceptTerms}
                onChange={(e) =>
                  setLoanData({ ...loanData, acceptTerms: e.target.checked })
                }
                className="mt-1 w-5 h-5 rounded border-border"
              />
              <span className="text-sm">
                I have read and agree to the terms and conditions of this loan
                agreement
              </span>
            </label>
          </div>
        )}

        {/* Step 6: Success */}
        {step === 6 && (
          <div className="text-center space-y-6 py-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl mb-2">Request Submitted!</h2>
              <p className="text-muted-foreground">
                Your loan request has been submitted successfully. We'll review
                your application and get back to you within 24-48 hours.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount Requested</span>
                <span className="font-medium text-primary">
                  ${parseFloat(loanData.amount).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-yellow-600">Pending Review</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reference ID</span>
                <span className="font-medium">LN{Date.now().toString().slice(-8)}</span>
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
        {step < 6 && (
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
              onClick={step === 5 ? handleSubmitLoan : handleNext}
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl"
            >
              {step === 5 ? "Submit Request" : "Next"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
