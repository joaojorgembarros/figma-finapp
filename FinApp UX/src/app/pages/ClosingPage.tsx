import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Calendar, Target, TrendingUp, Check, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function ClosingPage() {
  const navigate = useNavigate();
  const [closingType, setClosingType] = useState<"monthly" | "biweekly">("monthly");
  const [allocations, setAllocations] = useState<Record<number, string>>({});

  const availableBalance = 3243.7;

  const goals = [
    {
      id: 1,
      name: "Viagem para Europa",
      icon: "✈️",
      target: 20000,
      saved: 13000,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      name: "Reserva de Emergência",
      icon: "💰",
      target: 20000,
      saved: 16400,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: 3,
      name: "Novo Carro",
      icon: "🚗",
      target: 80000,
      saved: 24000,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: 4,
      name: "Curso de Inglês",
      icon: "📚",
      target: 3000,
      saved: 2100,
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-100",
    },
  ];

  const totalAllocated = Object.values(allocations).reduce(
    (sum, value) => sum + (parseFloat(value) || 0),
    0
  );

  const remaining = availableBalance - totalAllocated;

  const handleAllocationChange = (goalId: number, value: string) => {
    // Only allow numbers and decimal point
    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setAllocations((prev) => ({ ...prev, [goalId]: value }));
    }
  };

  const handleAutoDistribute = () => {
    const activeGoals = goals.filter((goal) => goal.saved < goal.target);
    const perGoal = availableBalance / activeGoals.length;
    const newAllocations: Record<number, string> = {};
    
    activeGoals.forEach((goal) => {
      newAllocations[goal.id] = perGoal.toFixed(2);
    });
    
    setAllocations(newAllocations);
    toast.success("Saldo distribuído igualmente entre as metas");
  };

  const handleConfirmClosing = () => {
    if (totalAllocated > availableBalance) {
      toast.error("O valor alocado não pode ser maior que o saldo disponível");
      return;
    }

    toast.success("Fechamento realizado com sucesso!");
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Fechamento</h1>
        <p className="text-slate-600">Distribua seu saldo nas metas</p>
      </motion.div>

      {/* Available Balance Card */}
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
            <TrendingUp className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Saldo Disponível</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            R$ {availableBalance.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </h2>
          <p className="text-white/90 text-sm">
            {closingType === "monthly" ? "Fechamento Mensal" : "Fechamento Quinzenal"}
          </p>
        </div>
      </motion.div>

      {/* Closing Type Toggle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="mb-6"
      >
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Tipo de Fechamento
        </label>
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-lg flex gap-2">
          <button
            onClick={() => setClosingType("monthly")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              closingType === "monthly"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                : "text-slate-600"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Mensal
          </button>
          <button
            onClick={() => setClosingType("biweekly")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              closingType === "biweekly"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                : "text-slate-600"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Quinzenal
          </button>
        </div>
      </motion.div>

      {/* Auto Distribute Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={handleAutoDistribute}
        className="w-full mb-4 py-3 bg-white/80 backdrop-blur-md border-2 border-blue-600 text-blue-600 font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
      >
        <Target className="w-5 h-5" />
        Distribuir Igualmente
      </motion.button>

      {/* Goals Allocation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Alocar nas Metas
        </h3>

        <div className="space-y-4">
          {goals.map((goal, index) => {
            const progress = (goal.saved / goal.target) * 100;
            const isComplete = progress >= 100;
            const currentAllocation = parseFloat(allocations[goal.id] || "0");

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className={`bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg ${
                  isComplete ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-12 h-12 ${goal.bgColor} rounded-xl flex items-center justify-center text-xl`}
                  >
                    {goal.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">{goal.name}</p>
                    <p className="text-sm text-slate-500">
                      R$ {goal.saved.toLocaleString("pt-BR")} de R${" "}
                      {goal.target.toLocaleString("pt-BR")}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${goal.color} rounded-full`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Allocation Input */}
                {!isComplete && (
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 font-semibold">
                      R$
                    </span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={allocations[goal.id] || ""}
                      onChange={(e) =>
                        handleAllocationChange(goal.id, e.target.value)
                      }
                      placeholder="0,00"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                )}

                {isComplete && (
                  <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                    <Check className="w-4 h-4" />
                    Meta concluída
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg mb-6"
      >
        <h3 className="font-semibold text-slate-800 mb-4">Resumo</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-slate-600">Saldo Disponível</p>
            <p className="font-semibold text-slate-800">
              R$ {availableBalance.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-slate-600">Total Alocado</p>
            <p className="font-semibold text-blue-600">
              -R$ {totalAllocated.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </div>

          <div className="h-px bg-slate-200" />

          <div className="flex items-center justify-between">
            <p className="font-semibold text-slate-800">Saldo Restante</p>
            <p
              className={`font-bold text-lg ${
                remaining < 0 ? "text-red-600" : "text-green-600"
              }`}
            >
              R$ {remaining.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {remaining < 0 && (
          <div className="mt-4 flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-800">
              O valor total alocado excede o saldo disponível. Ajuste os valores.
            </p>
          </div>
        )}

        {remaining > 0 && totalAllocated > 0 && (
          <div className="mt-4 flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-xl">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-800">
              Ainda há R$ {remaining.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} disponível
              para alocar.
            </p>
          </div>
        )}
      </motion.div>

      {/* Confirm Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleConfirmClosing}
        disabled={totalAllocated === 0 || remaining < 0}
        className={`w-full py-4 rounded-2xl font-semibold shadow-lg flex items-center justify-center gap-2 transition-all ${
          totalAllocated === 0 || remaining < 0
            ? "bg-slate-300 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
        }`}
      >
        <Check className="w-5 h-5" />
        Confirmar Fechamento
      </motion.button>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-6 bg-purple-50 rounded-2xl p-5 border border-purple-200"
      >
        <div className="flex gap-3">
          <Target className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-purple-900 mb-1">Como funciona?</p>
            <p className="text-sm text-purple-700">
              Ao confirmar o fechamento, o valor alocado será transferido para suas
              metas e um novo ciclo será iniciado. O saldo restante permanecerá
              disponível para o próximo fechamento.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
