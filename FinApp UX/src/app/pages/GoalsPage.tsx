import { motion } from "motion/react";
import { Target, TrendingUp, Plus, Calendar, DollarSign } from "lucide-react";
import { Link } from "react-router";

export function GoalsPage() {
  const goals = [
    {
      id: 1,
      name: "Viagem para Europa",
      icon: "✈️",
      target: 20000,
      saved: 13000,
      deadline: "Dez 2026",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      name: "Reserva de Emergência",
      icon: "💰",
      target: 20000,
      saved: 16400,
      deadline: "Jun 2026",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: 3,
      name: "Novo Carro",
      icon: "🚗",
      target: 80000,
      saved: 24000,
      deadline: "Dez 2027",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: 4,
      name: "Curso de Inglês",
      icon: "📚",
      target: 3000,
      saved: 2100,
      deadline: "Abr 2026",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-100",
    },
  ];

  const calculateMonthsRemaining = (deadline: string) => {
    // Simplified calculation for demo
    return 9;
  };

  const calculateMonthlyNeeded = (target: number, saved: number, months: number) => {
    return (target - saved) / months;
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Planejamento
        </h1>
        <p className="text-slate-600">Suas metas financeiras</p>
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
            <Target className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Total em Metas</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">
            R$ {goals.reduce((sum, g) => sum + g.saved, 0).toLocaleString("pt-BR")}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Metas Ativas</p>
              <p className="text-white font-semibold text-lg">{goals.length}</p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Objetivo Total</p>
              <p className="text-white font-semibold text-lg">
                R$ {(goals.reduce((sum, g) => sum + g.target, 0) / 1000).toFixed(0)}k
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Goals List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {goals.map((goal, index) => {
          const progress = (goal.saved / goal.target) * 100;
          const remaining = goal.target - goal.saved;
          const monthsLeft = calculateMonthsRemaining(goal.deadline);
          const monthlyNeeded = calculateMonthlyNeeded(
            goal.target,
            goal.saved,
            monthsLeft
          );

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 ${goal.bgColor} rounded-xl flex items-center justify-center text-xl`}>
                  {goal.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">{goal.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <Calendar className="w-3 h-3" />
                    <span>Meta: {goal.deadline}</span>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Progresso</p>
                    <p className="text-lg font-bold text-slate-800">
                      R$ {goal.saved.toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-600 mb-1">Objetivo</p>
                    <p className="text-lg font-bold text-slate-800">
                      R$ {goal.target.toLocaleString("pt-BR")}
                    </p>
                  </div>
                </div>

                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className={`h-full bg-gradient-to-r ${goal.color} rounded-full`}
                  />
                </div>

                <div className="flex items-center justify-between mt-2">
                  <p className="text-sm font-semibold text-blue-600">
                    {progress.toFixed(0)}% concluído
                  </p>
                  <p className="text-sm text-slate-600">
                    Faltam R$ {remaining.toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Por mês</p>
                    <p className="text-sm font-semibold text-slate-800">
                      R$ {monthlyNeeded.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Tempo restante</p>
                    <p className="text-sm font-semibold text-slate-800">
                      {monthsLeft} meses
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Add Goal Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
      >
        <Link to="/goals/new" className="w-full flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Nova Meta
        </Link>
      </motion.button>

      {/* Tip Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-6 bg-green-50 rounded-2xl p-5 border border-green-200"
      >
        <div className="flex gap-3">
          <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900 mb-1">Você está indo bem!</p>
            <p className="text-sm text-green-700">
              Mantenha o ritmo e você alcançará suas metas financeiras mais rápido
              do que imagina.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}