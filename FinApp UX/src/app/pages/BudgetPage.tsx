import { motion } from "motion/react";
import { PieChart, TrendingUp, AlertCircle } from "lucide-react";

export function BudgetPage() {
  const budgetCategories = [
    {
      name: "Moradia",
      icon: "🏠",
      budget: 2000,
      spent: 1800,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Alimentação",
      icon: "🍔",
      budget: 1200,
      spent: 856,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Transporte",
      icon: "🚗",
      budget: 800,
      spent: 620,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "Lazer",
      icon: "🎮",
      budget: 500,
      spent: 480,
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-100",
    },
    {
      name: "Saúde",
      icon: "💊",
      budget: 400,
      spent: 320,
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-100",
    },
    {
      name: "Educação",
      icon: "📚",
      budget: 600,
      spent: 600,
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-100",
    },
  ];

  const totalBudget = budgetCategories.reduce((sum, cat) => sum + cat.budget, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const remaining = totalBudget - totalSpent;

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Orçamento Mensal
        </h1>
        <p className="text-slate-600">Março 2026</p>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-3xl p-6 mb-6 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Orçamento Total</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">
            R$ {totalBudget.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Gasto</p>
              <p className="text-white font-semibold text-lg">
                R$ {totalSpent.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Disponível</p>
              <p className="text-white font-semibold text-lg">
                R$ {remaining.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Por Categoria
        </h3>

        <div className="space-y-4">
          {budgetCategories.map((category, index) => {
            const percentage = (category.spent / category.budget) * 100;
            const remaining = category.budget - category.spent;
            const isOverBudget = percentage > 100;

            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${category.bgColor} rounded-xl flex items-center justify-center text-xl`}>
                      {category.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">
                        {category.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        R$ {category.spent.toLocaleString("pt-BR")} de R${" "}
                        {category.budget.toLocaleString("pt-BR")}
                      </p>
                    </div>
                  </div>
                  
                  {isOverBudget && (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percentage, 100)}%` }}
                      transition={{ delay: 0.5 + index * 0.05, duration: 0.8 }}
                      className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <p className={`font-medium ${isOverBudget ? "text-red-600" : "text-slate-600"}`}>
                    {percentage.toFixed(0)}% utilizado
                  </p>
                  <p className={`font-semibold ${isOverBudget ? "text-red-600" : "text-green-600"}`}>
                    {isOverBudget ? "-" : "+"}R${" "}
                    {Math.abs(remaining).toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Tips Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-200"
      >
        <div className="flex gap-3">
          <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-900 mb-1">Dica do mês</p>
            <p className="text-sm text-blue-700">
              Você economizou R$ {remaining.toLocaleString("pt-BR")} este mês! 
              Continue assim e alcance suas metas mais rápido.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
