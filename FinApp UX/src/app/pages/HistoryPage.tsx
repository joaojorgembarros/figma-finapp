import { useState } from "react";
import { motion } from "motion/react";
import { Filter, Search, TrendingUp, TrendingDown } from "lucide-react";

export function HistoryPage() {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const transactions = [
    {
      id: 1,
      title: "Salário",
      category: "Receita",
      amount: 8500.0,
      date: "15/03/2026",
      type: "income",
      month: "Março 2026",
    },
    {
      id: 2,
      title: "Supermercado",
      category: "Alimentação",
      amount: -456.8,
      date: "14/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 3,
      title: "Freelance",
      category: "Receita Extra",
      amount: 1200.0,
      date: "12/03/2026",
      type: "income",
      month: "Março 2026",
    },
    {
      id: 4,
      title: "Aluguel",
      category: "Moradia",
      amount: -1800.0,
      date: "10/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 5,
      title: "Netflix",
      category: "Lazer",
      amount: -39.9,
      date: "08/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 6,
      title: "Restaurante",
      category: "Alimentação",
      amount: -180.0,
      date: "06/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 7,
      title: "Uber",
      category: "Transporte",
      amount: -45.5,
      date: "05/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 8,
      title: "Farmácia",
      category: "Saúde",
      amount: -125.3,
      date: "03/03/2026",
      type: "expense",
      month: "Março 2026",
    },
    {
      id: 9,
      title: "Salário",
      category: "Receita",
      amount: 8500.0,
      date: "15/02/2026",
      type: "income",
      month: "Fevereiro 2026",
    },
    {
      id: 10,
      title: "Conta de Luz",
      category: "Moradia",
      amount: -280.0,
      date: "12/02/2026",
      type: "expense",
      month: "Fevereiro 2026",
    },
  ];

  const filteredTransactions = transactions.filter((t) => {
    const matchesFilter = filter === "all" || t.type === filter;
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Group by month
  const groupedTransactions = filteredTransactions.reduce((acc, transaction) => {
    if (!acc[transaction.month]) {
      acc[transaction.month] = [];
    }
    acc[transaction.month].push(transaction);
    return acc;
  }, {} as Record<string, typeof transactions>);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Histórico</h1>
        <p className="text-slate-600">Todas as suas transações</p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar transações..."
            className="w-full pl-12 pr-4 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg"
          />
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-lg mb-6 flex gap-2"
      >
        <button
          onClick={() => setFilter("all")}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
            filter === "all"
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
              : "text-slate-600"
          }`}
        >
          Todas
        </button>
        <button
          onClick={() => setFilter("income")}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
            filter === "income"
              ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
              : "text-slate-600"
          }`}
        >
          Receitas
        </button>
        <button
          onClick={() => setFilter("expense")}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
            filter === "expense"
              ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg"
              : "text-slate-600"
          }`}
        >
          Despesas
        </button>
      </motion.div>

      {/* Transactions by Month */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        {Object.entries(groupedTransactions).map(([month, monthTransactions], monthIndex) => (
          <div key={month}>
            <h3 className="text-sm font-semibold text-slate-500 mb-3 ml-1">
              {month}
            </h3>
            <div className="space-y-3">
              {monthTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + monthIndex * 0.1 + index * 0.05 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          transaction.type === "income"
                            ? "bg-green-100"
                            : "bg-red-100"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {transaction.title}
                        </p>
                        <p className="text-sm text-slate-500">
                          {transaction.category} • {transaction.date}
                        </p>
                      </div>
                    </div>
                    <p
                      className={`font-semibold ${
                        transaction.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : ""}R${" "}
                      {Math.abs(transaction.amount).toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Nenhuma transação encontrada</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
