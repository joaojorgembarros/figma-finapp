import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Target, DollarSign, Calendar, Check } from "lucide-react";
import { toast } from "sonner";

export function CreateGoalPage() {
  const navigate = useNavigate();
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast.success("Meta criada com sucesso!");
    setTimeout(() => {
      navigate("/goals");
    }, 500);
  };

  const monthsUntilDeadline = deadline ? Math.max(1, Math.ceil(
    (new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30)
  )) : 0;

  const monthlyNeeded = targetAmount && monthsUntilDeadline
    ? (parseFloat(targetAmount) / monthsUntilDeadline).toFixed(2)
    : "0.00";

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </button>
          <h1 className="text-3xl font-bold text-slate-800">Nova Meta</h1>
        </div>
        <p className="text-slate-600 text-center">
          Defina um objetivo financeiro e comece a poupar
        </p>
      </motion.div>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-6 mb-6"
      >
        <form onSubmit={handleCreateGoal} className="space-y-5">
          {/* Goal Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Nome da meta
            </label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="Ex: Viagem, Carro novo, Reserva..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Target Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Valor alvo
            </label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <span className="absolute left-12 top-1/2 -translate-y-1/2 text-slate-600 font-semibold">
                R$
              </span>
              <input
                type="number"
                step="0.01"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                placeholder="0,00"
                className="w-full pl-20 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Prazo desejado
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Calculation Preview */}
          {targetAmount && deadline && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-200"
            >
              <p className="text-sm text-slate-600 mb-2">Previsão mensal</p>
              <p className="text-2xl font-bold text-blue-600">
                R$ {monthlyNeeded}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                para atingir sua meta em {monthsUntilDeadline} meses
              </p>
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2 mt-6"
          >
            <Check className="w-5 h-5" />
            Criar Meta
          </motion.button>
        </form>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-purple-50 rounded-2xl p-5 border border-purple-200"
      >
        <div className="flex gap-3">
          <Target className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-purple-900 mb-1">Como funciona?</p>
            <p className="text-sm text-purple-700">
              Ao fazer fechamentos mensais ou quinzenais, você poderá alocar parte
              do seu saldo para essa meta. O FinApp acompanha seu progresso automaticamente.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
