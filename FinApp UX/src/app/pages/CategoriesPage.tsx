import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, Check } from "lucide-react";
import { toast } from "sonner";

export function CategoriesPage() {
  const [showModal, setShowModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryIcon, setNewCategoryIcon] = useState("");
  const [newCategoryType, setNewCategoryType] = useState<"income" | "expense">("expense");

  const categories = [
    { id: 1, name: "Moradia", icon: "🏠", type: "expense", color: "bg-blue-100", textColor: "text-blue-700" },
    { id: 2, name: "Alimentação", icon: "🍔", type: "expense", color: "bg-green-100", textColor: "text-green-700" },
    { id: 3, name: "Transporte", icon: "🚗", type: "expense", color: "bg-purple-100", textColor: "text-purple-700" },
    { id: 4, name: "Lazer", icon: "🎮", type: "expense", color: "bg-pink-100", textColor: "text-pink-700" },
    { id: 5, name: "Saúde", icon: "💊", type: "expense", color: "bg-red-100", textColor: "text-red-700" },
    { id: 6, name: "Educação", icon: "📚", type: "expense", color: "bg-yellow-100", textColor: "text-yellow-700" },
    { id: 7, name: "Salário", icon: "💰", type: "income", color: "bg-emerald-100", textColor: "text-emerald-700" },
    { id: 8, name: "Freelance", icon: "💼", type: "income", color: "bg-cyan-100", textColor: "text-cyan-700" },
  ];

  const availableIcons = ["🏠", "🍔", "🚗", "🎮", "💊", "📚", "💰", "💼", "✈️", "🛍️", "📱", "⚡", "💡", "🎯", "🎨", "🏋️"];

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCategoryName || !newCategoryIcon) {
      toast.error("Preencha todos os campos");
      return;
    }

    toast.success("Categoria criada com sucesso!");
    setShowModal(false);
    setNewCategoryName("");
    setNewCategoryIcon("");
    setNewCategoryType("expense");
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Categorias</h1>
        <p className="text-slate-600">Organize seus lançamentos</p>
      </motion.div>

      {/* Categories List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-3 mb-6"
      >
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.03 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center text-xl`}>
                  {category.icon}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{category.name}</p>
                  <p className="text-sm text-slate-500">
                    {category.type === "income" ? "Receita" : "Despesa"}
                  </p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full ${category.color} ${category.textColor} text-xs font-medium`}>
                {category.type === "income" ? "Entrada" : "Saída"}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Add Category Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowModal(true)}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Nova Categoria
      </motion.button>

      {/* Create Category Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-md mx-auto"
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 relative">
                  <button
                    onClick={() => setShowModal(false)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                  <h2 className="text-2xl font-bold text-white">Nova Categoria</h2>
                </div>

                {/* Form */}
                <form onSubmit={handleCreateCategory} className="p-6 space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nome da categoria
                    </label>
                    <input
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="Ex: Compras, Investimentos..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  {/* Type */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Tipo
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setNewCategoryType("expense")}
                        className={`py-3 rounded-2xl font-semibold transition-all ${
                          newCategoryType === "expense"
                            ? "bg-red-500 text-white shadow-lg"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        Despesa
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewCategoryType("income")}
                        className={`py-3 rounded-2xl font-semibold transition-all ${
                          newCategoryType === "income"
                            ? "bg-green-500 text-white shadow-lg"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        Receita
                      </button>
                    </div>
                  </div>

                  {/* Icon */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Escolha um ícone
                    </label>
                    <div className="grid grid-cols-8 gap-2">
                      {availableIcons.map((icon) => (
                        <button
                          key={icon}
                          type="button"
                          onClick={() => setNewCategoryIcon(icon)}
                          className={`aspect-square rounded-xl text-2xl flex items-center justify-center transition-all ${
                            newCategoryIcon === icon
                              ? "bg-blue-500 scale-110 shadow-lg"
                              : "bg-slate-100 hover:bg-slate-200"
                          }`}
                        >
                          {icon}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold rounded-2xl hover:bg-slate-200 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Criar
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
