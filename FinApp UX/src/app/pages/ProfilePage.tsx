import { motion } from "motion/react";
import { User, Mail, Calendar, Briefcase, DollarSign, TrendingUp, Edit } from "lucide-react";

export function ProfilePage() {
  const user = {
    name: "Maria Clara",
    email: "maria@email.com",
    birthDate: "15/05/1995",
    occupation: "Designer UI/UX",
    fixedIncome: 8500.0,
    variableIncome: 1200.0,
  };

  const profileFields = [
    {
      icon: User,
      label: "Nome Completo",
      value: user.name,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Mail,
      label: "E-mail",
      value: user.email,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      icon: Calendar,
      label: "Data de Nascimento",
      value: user.birthDate,
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600",
    },
    {
      icon: Briefcase,
      label: "Ocupação",
      value: user.occupation,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Perfil</h1>
        <p className="text-slate-600">Informações pessoais e financeiras</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-3xl p-6 mb-6 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative text-center">
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
            MC
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
          <p className="text-blue-100">{user.email}</p>
        </div>
      </motion.div>

      {/* Personal Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">
            Informações Pessoais
          </h3>
          <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
            <Edit className="w-4 h-4" />
            Editar
          </button>
        </div>

        <div className="space-y-3">
          {profileFields.map((field, index) => {
            const Icon = field.icon;
            
            return (
              <motion.div
                key={field.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${field.bgColor} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${field.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-600">{field.label}</p>
                    <p className="font-medium text-slate-800">{field.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Financial Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">
            Informações Financeiras
          </h3>
          <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
            <Edit className="w-4 h-4" />
            Editar
          </button>
        </div>

        <div className="space-y-3">
          {/* Fixed Income */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600">Renda Fixa Mensal</p>
                <p className="font-semibold text-lg text-slate-800">
                  R$ {user.fixedIncome.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Variable Income */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600">Renda Variável Média</p>
                <p className="font-semibold text-lg text-slate-800">
                  R$ {user.variableIncome.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Total Income */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="relative overflow-hidden bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-5 shadow-lg"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl" />
            
            <div className="relative">
              <p className="text-green-100 text-sm mb-1">Renda Total Mensal</p>
              <p className="text-3xl font-bold text-white">
                R${" "}
                {(user.fixedIncome + user.variableIncome).toLocaleString(
                  "pt-BR",
                  { minimumFractionDigits: 2 }
                )}
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Configurações
        </h3>

        <div className="space-y-3">
          <button className="w-full bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg text-left hover:bg-white transition-colors">
            <p className="font-medium text-slate-800">Notificações</p>
            <p className="text-sm text-slate-500">Gerencie alertas e lembretes</p>
          </button>

          <button className="w-full bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg text-left hover:bg-white transition-colors">
            <p className="font-medium text-slate-800">Privacidade</p>
            <p className="text-sm text-slate-500">
              Controle seus dados e segurança
            </p>
          </button>

          <button className="w-full bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg text-left hover:bg-white transition-colors">
            <p className="font-medium text-slate-800">Alterar Senha</p>
            <p className="text-sm text-slate-500">Atualize sua senha de acesso</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
