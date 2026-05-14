import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  ArrowUpRight,
  Plus,
  FileText,
  Eye,
  EyeOff,
  Copy,
  Check,
} from "lucide-react";
import { Logo } from "../../assets";

export function CardPage() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const [copied, setCopied] = useState(false);
  const [account, setAccount] = useState({
    accountNumber: "1234567890",
    balance: 5000.0,
  });

  useEffect(() => {
    const accountData = localStorage.getItem("account");
    if (accountData) {
      setAccount(JSON.parse(accountData));
    }
  }, []);

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(account.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const services = [
    {
      icon: ArrowUpRight,
      label: "Transfer",
      path: "/transfer",
      color: "bg-blue-500",
    },
    {
      icon: Plus,
      label: "Deposit",
      path: "/deposit",
      color: "bg-green-500",
    },
    {
      icon: FileText,
      label: "Loan",
      path: "/loan",
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-8 pb-24 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-6">
          <img src={Logo} alt="ODB Logo" className="h-10" />
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="text-white"
          >
            {showBalance ? (
              <Eye className="w-6 h-6" />
            ) : (
              <EyeOff className="w-6 h-6" />
            )}
          </button>
        </div>

        <div className="text-white">
          <p className="text-sm opacity-90 mb-1">Total Balance</p>
          <h1 className="text-4xl mb-4">
            {showBalance ? `$${account.balance.toFixed(2)}` : "••••••"}
          </h1>
        </div>
      </div>

      <div className="px-6 -mt-16">
        {/* Card */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white shadow-lg mb-6">
          <div className="flex justify-between items-start mb-12">
            <div>
              <p className="text-sm opacity-75 mb-1">Account Number</p>
              <div className="flex items-center gap-2">
                <p className="text-lg tracking-wider">
                  {account.accountNumber.replace(/(\d{4})/g, "$1 ").trim()}
                </p>
                <button onClick={copyAccountNumber} className="opacity-75">
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <img src={Logo} alt="ODB" className="h-8 opacity-75" />
          </div>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm opacity-75 mb-1">Balance</p>
              <p className="text-2xl">
                {showBalance ? `$${account.balance.toFixed(2)}` : "••••••"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-75 mb-1">Valid Thru</p>
              <p className="text-sm">12/28</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mb-6">
          <h2 className="text-lg mb-4">Services</h2>
          <div className="grid grid-cols-3 gap-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.label}
                  onClick={() => navigate(service.path)}
                  className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-12 h-12 ${service.color} rounded-full flex items-center justify-center text-white`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm">{service.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg">Recent Transactions</h2>
            <button
              onClick={() => navigate("/history")}
              className="text-primary text-sm"
            >
              See All
            </button>
          </div>

          <div className="space-y-3">
            {[
              {
                name: "John Doe",
                amount: -150.0,
                date: "Mar 5, 2026",
                type: "Transfer",
              },
              {
                name: "Salary Deposit",
                amount: 2500.0,
                date: "Mar 1, 2026",
                type: "Deposit",
              },
              {
                name: "Jane Smith",
                amount: -75.5,
                date: "Feb 28, 2026",
                type: "Transfer",
              },
            ].map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-card rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.amount > 0
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    <ArrowUpRight
                      className={`w-5 h-5 ${
                        transaction.amount > 0 ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {transaction.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-medium ${
                      transaction.amount > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : ""}$
                    {Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {transaction.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
