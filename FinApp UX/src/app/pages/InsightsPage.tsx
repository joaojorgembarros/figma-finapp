import { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, BarChart3, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, Legend } from "recharts";

export function InsightsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<"month" | "3months" | "6months" | "year">("month");
  const [currentMonth, setCurrentMonth] = useState("Março 2026");

  // Summary data
  const monthSummary = {
    totalIncome: 9700,
    totalExpenses: 6456.3,
    balance: 3243.7,
  };

  // Pie Chart Data - Expenses by Category
  const categoryData = [
    { name: "Moradia", value: 1800, color: "#3B82F6", percentage: 27.9 },
    { name: "Alimentação", value: 1636.8, color: "#10B981", percentage: 25.4 },
    { name: "Transporte", value: 1165.5, color: "#8B5CF6", percentage: 18.0 },
    { name: "Lazer", value: 919.9, color: "#EC4899", percentage: 14.2 },
    { name: "Saúde", value: 645.3, color: "#EF4444", percentage: 10.0 },
    { name: "Outros", value: 288.8, color: "#F59E0B", percentage: 4.5 },
  ];

  // Bar Chart Data - Income vs Expenses comparison
  const comparisonData = [
    { month: "Jan", receitas: 8500, despesas: 5800 },
    { month: "Fev", receitas: 8500, despesas: 6200 },
    { month: "Mar", receitas: 9700, despesas: 6456.3 },
  ];

  // Area Chart Data - Daily spending evolution
  const dailySpendingData = [
    { day: "1", value: 0 },
    { day: "3", value: 1800 },
    { day: "5", value: 2245.5 },
    { day: "6", value: 2425.5 },
    { day: "8", value: 2465.4 },
    { day: "10", value: 4265.4 },
    { day: "12", value: 5465.4 },
    { day: "14", value: 5922.2 },
    { day: "15", value: 5922.2 },
    { day: "17", value: 6456.3 },
  ];

  const insights = [
    {
      type: "warning",
      text: "Sua maior despesa foi Moradia (27.9%)",
      icon: "🏠",
      color: "bg-orange-50 border-orange-200",
      textColor: "text-orange-900",
    },
    {
      type: "success",
      text: "Suas receitas foram maiores que as despesas neste mês",
      icon: "✅",
      color: "bg-green-50 border-green-200",
      textColor: "text-green-900",
    },
    {
      type: "info",
      text: "Você gastou 4% a mais que no mês passado",
      icon: "📊",
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-900",
    },
  ];

  const periods = [
    { value: "month", label: "Mês" },
    { value: "3months", label: "3 Meses" },
    { value: "6months", label: "6 Meses" },
    { value: "year", label: "Ano" },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Gráficos</h1>
        <p className="text-slate-600">Visualize seus gastos e receitas</p>
      </motion.div>

      {/* Summary Card */}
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
            <BarChart3 className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Resumo de {currentMonth}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3">
              <p className="text-white/90 text-xs mb-1">Recebido</p>
              <p className="text-white font-semibold text-sm">
                R$ {monthSummary.totalIncome.toLocaleString("pt-BR")}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3">
              <p className="text-white/90 text-xs mb-1">Gasto</p>
              <p className="text-white font-semibold text-sm">
                R$ {monthSummary.totalExpenses.toLocaleString("pt-BR")}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3">
              <p className="text-white/90 text-xs mb-1">Saldo</p>
              <p className="text-white font-semibold text-sm">
                +R$ {monthSummary.balance.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Period Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-lg flex gap-2">
          {periods.map((period) => (
            <button
              key={period.value}
              onClick={() => setSelectedPeriod(period.value as any)}
              className={`flex-1 py-2 px-2 rounded-xl text-sm font-semibold transition-all ${
                selectedPeriod === period.value
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "text-slate-600"
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg">
            <ChevronLeft className="w-5 h-5 text-slate-700" />
          </button>
          <p className="font-semibold text-slate-800">{currentMonth}</p>
          <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg">
            <ChevronRight className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </motion.div>

      {/* Pie Chart - Category Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Gastos por Categoria
        </h3>

        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="space-y-2 mt-4">
          {categoryData.map((category) => (
            <div key={category.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-sm text-slate-700">{category.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-800">
                  R$ {category.value.toLocaleString("pt-BR")}
                </span>
                <span className="text-xs text-slate-500 min-w-[40px] text-right">
                  {category.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bar Chart - Income vs Expenses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Receitas vs Despesas
        </h3>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={comparisonData} barGap={8}>
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
              formatter={(value) => value === 'receitas' ? 'Receitas' : 'Despesas'}
            />
            <Bar dataKey="receitas" fill="#10B981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="despesas" fill="#EF4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Area Chart - Daily Spending */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Evolução dos Gastos no Mês
        </h3>

        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={dailySpendingData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              tick={{ fontSize: 12, fill: '#64748b' }}
              label={{ value: 'Dia do mês', position: 'insideBottom', offset: -5, fontSize: 12, fill: '#64748b' }}
            />
            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`}
              labelFormatter={(label) => `Dia ${label}`}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#8B5CF6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Insights Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Info className="w-5 h-5 text-slate-700" />
          <h3 className="text-lg font-semibold text-slate-800">Insights</h3>
        </div>

        <div className="space-y-3">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className={`rounded-2xl p-4 border ${insight.color}`}
            >
              <div className="flex gap-3">
                <span className="text-xl">{insight.icon}</span>
                <p className={`text-sm font-medium ${insight.textColor}`}>
                  {insight.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="grid grid-cols-2 gap-3"
      >
        <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <p className="text-xs text-green-700">Economia</p>
          </div>
          <p className="text-xl font-bold text-green-900">
            R$ {monthSummary.balance.toLocaleString("pt-BR")}
          </p>
        </div>

        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="w-4 h-4 text-blue-600" />
            <p className="text-xs text-blue-700">Taxa de Economia</p>
          </div>
          <p className="text-xl font-bold text-blue-900">
            {((monthSummary.balance / monthSummary.totalIncome) * 100).toFixed(1)}%
          </p>
        </div>
      </motion.div>
    </div>
  );
}
