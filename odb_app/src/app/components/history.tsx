import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowDownRight, FileText, Filter } from "lucide-react";

export function History() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Load transactions from localStorage
    const history = JSON.parse(localStorage.getItem("history") || "[]");
    setTransactions(history);
  }, []);

  const mockTransactions = [
    {
      type: "transfer",
      amount: -150.0,
      to: "9876543210",
      description: "Payment",
      date: "2026-03-05T10:30:00",
      status: "completed",
    },
    {
      type: "deposit",
      amount: 2500.0,
      description: "Salary",
      date: "2026-03-01T08:00:00",
      status: "completed",
    },
    {
      type: "transfer",
      amount: -75.5,
      to: "5555555555",
      description: "Lunch",
      date: "2026-02-28T12:15:00",
      status: "completed",
    },
    {
      type: "loan",
      amount: 5000.0,
      purpose: "Business",
      date: "2026-02-15T14:20:00",
      status: "approved",
    },
  ];

  const allTransactions = [...transactions, ...mockTransactions];

  const filteredTransactions = allTransactions.filter((t) => {
    if (filter === "all") return true;
    return t.type === filter;
  });

  const getIcon = (type: string, amount: number) => {
    if (type === "loan") return <FileText className="w-5 h-5" />;
    if (amount > 0)
      return <ArrowDownRight className="w-5 h-5 rotate-180" />;
    return <ArrowUpRight className="w-5 h-5" />;
  };

  const getColor = (type: string, amount: number) => {
    if (type === "loan") return "bg-yellow-100 text-yellow-600";
    if (amount > 0) return "bg-green-100 text-green-600";
    return "bg-red-100 text-red-600";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-6">
        <h1 className="text-2xl text-white mb-4">Transaction History</h1>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto">
          {["all", "transfer", "deposit", "loan"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full capitalize whitespace-nowrap transition-colors ${
                filter === f
                  ? "bg-white text-primary"
                  : "bg-primary/80 text-white border border-white/30"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No transactions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTransactions.map((transaction, index) => (
              <div
                key={index}
                className="bg-card p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${getColor(
                        transaction.type,
                        transaction.amount
                      )}`}
                    >
                      {getIcon(transaction.type, transaction.amount)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium capitalize mb-1">
                        {transaction.type}
                        {transaction.to && ` to ${transaction.to}`}
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        {transaction.description || transaction.purpose}
                      </p>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-muted-foreground">
                          {formatDate(transaction.date)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full ${
                            transaction.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : transaction.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-medium text-lg ${
                        transaction.type === "loan"
                          ? "text-yellow-600"
                          : transaction.amount > 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.amount > 0 ? "+" : ""}$
                      {Math.abs(transaction.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
