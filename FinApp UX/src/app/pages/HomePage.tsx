import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  CheckCircle,
  Plus,
  Upload,
  History,
  PieChart,
} from "lucide-react";
import { Link } from "react-router";

export function HomePage() {
  const balance = 12450.75;
  const income = 8500.0;
  const expenses = 4325.5;
  const netIncome = income - expenses;

  const recentTransactions = [
    {
      id: 1,
      title: "Salário",
      category: "Receita",
      amount: 8500.0,
      date: "15/03/2026",
      type: "income",
    },
    {
      id: 2,
      title: "Aluguel",
      category: "Moradia",
      amount: -1800.0,
      date: "10/03/2026",
      type: "expense",
    },
    {
      id: 3,
      title: "Supermercado",
      category: "Alimentação",
      amount: -456.8,
      date: "14/03/2026",
      type: "expense",
    },
    {
      id: 4,
      title: "Freelance",
      category: "Receita Extra",
      amount: 1200.0,
      date: "12/03/2026",
      type: "income",
    },
  ];

  const goals = [
    { name: "Viagem para Europa", progress: 65, saved: 13000, target: 20000 },
    { name: "Reserva de Emergência", progress: 82, saved: 16400, target: 20000 },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <p className="text-slate-600 mb-1">Olá,</p>
        <h1 className="text-3xl font-bold text-slate-800">Maria Clara 👋</h1>
      </motion.div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-3xl p-6 mb-6 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Saldo Atual</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">
            R$ {balance.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <ArrowUpRight className="w-4 h-4 text-green-300" />
                <p className="text-white/90 text-xs">Receitas</p>
              </div>
              <p className="text-white font-semibold text-lg">
                R$ {income.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <ArrowDownRight className="w-4 h-4 text-red-300" />
                <p className="text-white/90 text-xs">Despesas</p>
              </div>
              <p className="text-white font-semibold text-lg">
                R$ {expenses.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Net Income */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-4 mb-6 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-600 text-sm mb-1">Resultado do Mês</p>
            <p className="text-2xl font-bold text-green-600">
              +R$ {netIncome.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </motion.div>

      {/* Closing CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Link to="/closing">
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-5 mb-6 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">
                    Fazer Fechamento
                  </p>
                  <p className="text-sm text-emerald-100">
                    Distribua R$ {netIncome.toLocaleString("pt-BR")} nas suas metas
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Atalhos Rápidos
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          <Link to="/add-transaction">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
              <p className="font-semibold text-slate-800 text-sm">
                Lançar Transação
              </p>
            </div>
          </Link>

          <Link to="/import">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                <Upload className="w-6 h-6 text-purple-600" />
              </div>
              <p className="font-semibold text-slate-800 text-sm">
                Importar Extrato
              </p>
            </div>
          </Link>

          <Link to="/history">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                <History className="w-6 h-6 text-green-600" />
              </div>
              <p className="font-semibold text-slate-800 text-sm">
                Ver Histórico
              </p>
            </div>
          </Link>

          <Link to="/budget">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-3">
                <PieChart className="w-6 h-6 text-pink-600" />
              </div>
              <p className="font-semibold text-slate-800 text-sm">
                Ver Orçamento
              </p>
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Goals Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Metas em Andamento</h3>
          <Link
            to="/goals"
            className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            Ver todas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-600" />
                <p className="font-medium text-slate-800">{goal.name}</p>
              </div>
              <div className="flex items-end justify-between mb-2">
                <p className="text-sm text-slate-600">
                  R$ {goal.saved.toLocaleString("pt-BR")} de R${" "}
                  {goal.target.toLocaleString("pt-BR")}
                </p>
                <p className="text-sm font-semibold text-blue-600">
                  {goal.progress}%
                </p>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">
            Transações Recentes
          </h3>
          <Link
            to="/history"
            className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            Ver todas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {recentTransactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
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
      </motion.div>
    </div>
  );
}