import { useState } from "react";
import { motion } from "motion/react";
import { Users, Plus, Link as LinkIcon, UserPlus, Crown, Mail } from "lucide-react";

export function FamilyGroupPage() {
  const [hasGroup, setHasGroup] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);

  const groupMembers = [
    {
      id: 1,
      name: "Maria Clara",
      email: "maria@email.com",
      role: "admin",
      contribution: 4500,
    },
    {
      id: 2,
      name: "João Pedro",
      email: "joao@email.com",
      role: "member",
      contribution: 3800,
    },
  ];

  const groupStats = {
    totalIncome: 12300,
    totalExpenses: 6850,
    sharedBudget: 8500,
  };

  if (!hasGroup && !showCreateForm && !showJoinForm) {
    return (
      <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Grupo Familiar
          </h1>
          <p className="text-slate-600">Gerencie finanças em conjunto</p>
        </motion.div>

        {/* Empty State */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg text-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-12 h-12 text-blue-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            Organize as finanças da família
          </h2>
          <p className="text-slate-600 mb-8">
            Crie ou entre em um grupo para compartilhar orçamentos, despesas e
            metas com pessoas próximas.
          </p>

          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCreateForm(true)}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Criar Novo Grupo
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowJoinForm(true)}
              className="w-full py-4 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-2xl flex items-center justify-center gap-2"
            >
              <LinkIcon className="w-5 h-5" />
              Entrar em um Grupo
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (showCreateForm) {
    return (
      <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Criar Grupo Familiar
          </h1>
          <p className="text-slate-600">Defina o nome do seu grupo</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setHasGroup(true);
            setShowCreateForm(false);
          }}
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Nome do Grupo
            </label>
            <input
              type="text"
              placeholder="Ex: Família Silva"
              className="w-full px-4 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Descrição (opcional)
            </label>
            <textarea
              placeholder="Adicione uma descrição para o grupo..."
              rows={3}
              className="w-full px-4 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg resize-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg"
          >
            Criar Grupo
          </motion.button>

          <button
            type="button"
            onClick={() => setShowCreateForm(false)}
            className="w-full py-4 text-slate-600 font-medium"
          >
            Cancelar
          </button>
        </motion.form>
      </div>
    );
  }

  if (showJoinForm) {
    return (
      <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Entrar em Grupo
          </h1>
          <p className="text-slate-600">Insira o código do convite</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setHasGroup(true);
            setShowJoinForm(false);
          }}
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Código do Convite
            </label>
            <input
              type="text"
              placeholder="Ex: ABC123XYZ"
              className="w-full px-4 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg text-center text-2xl font-mono tracking-wider"
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg"
          >
            Entrar no Grupo
          </motion.button>

          <button
            type="button"
            onClick={() => setShowJoinForm(false)}
            className="w-full py-4 text-slate-600 font-medium"
          >
            Cancelar
          </button>
        </motion.form>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Família Silva
        </h1>
        <p className="text-slate-600">Finanças compartilhadas</p>
      </motion.div>

      {/* Stats Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-3xl p-6 mb-6 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-white/80" />
            <p className="text-white/90 text-sm">Orçamento do Grupo</p>
          </div>
          <h2 className="text-4xl font-bold text-white mb-6">
            R$ {groupStats.sharedBudget.toLocaleString("pt-BR")}
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Receitas</p>
              <p className="text-white font-semibold text-lg">
                R$ {groupStats.totalIncome.toLocaleString("pt-BR")}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
              <p className="text-white/90 text-xs mb-1">Despesas</p>
              <p className="text-white font-semibold text-lg">
                R$ {groupStats.totalExpenses.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Members */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Membros</h3>

        <div className="space-y-3">
          {groupMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-slate-800">{member.name}</p>
                      {member.role === "admin" && (
                        <Crown className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-sm text-slate-500">{member.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600">Contribuição</p>
                  <p className="font-semibold text-slate-800">
                    R$ {member.contribution.toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Invite Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 bg-white/80 backdrop-blur-md border-2 border-blue-600 text-blue-600 font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
      >
        <UserPlus className="w-5 h-5" />
        Convidar Membros
      </motion.button>

      {/* Invite Code */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-200"
      >
        <div className="flex items-start gap-3">
          <LinkIcon className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-blue-900 mb-2">Código do Grupo</p>
            <div className="bg-white rounded-xl p-3 border border-blue-200">
              <p className="text-center font-mono text-lg font-bold text-blue-600 tracking-wider">
                ABC123XYZ
              </p>
            </div>
            <p className="text-xs text-blue-700 mt-2">
              Compartilhe este código para convidar novos membros
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
