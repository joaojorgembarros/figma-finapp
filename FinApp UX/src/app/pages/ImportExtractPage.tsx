import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  X,
  FileSpreadsheet,
  Table,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Calendar,
  Check,
} from "lucide-react";
import { toast } from "sonner";

type FileType = "csv" | "xlsx" | "pdf" | null;
type ImportState = "empty" | "selected" | "preview" | "error" | "success";

interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  selected: boolean;
}

export function ImportExtractPage() {
  const navigate = useNavigate();
  const [selectedFormat, setSelectedFormat] = useState<FileType>(null);
  const [importState, setImportState] = useState<ImportState>("empty");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [detectedPeriod, setDetectedPeriod] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const fileFormats = [
    {
      type: "csv" as FileType,
      icon: Table,
      title: "CSV",
      description: "Ideal para importação rápida e estruturada",
      recommended: true,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      type: "xlsx" as FileType,
      icon: FileSpreadsheet,
      title: "Excel (.xlsx)",
      description: "Importe planilhas bancárias em formato Excel",
      recommended: true,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      type: "pdf" as FileType,
      icon: FileText,
      title: "PDF",
      description: "Leitura disponível, mas pode exigir mais revisão",
      recommended: false,
      color: "from-slate-500 to-slate-600",
      bgColor: "bg-slate-100",
      iconColor: "text-slate-600",
    },
  ];

  const handleFileSelect = (format: FileType) => {
    setSelectedFormat(format);
    
    // Simulate file selection
    const input = document.createElement("input");
    input.type = "file";
    input.accept = format === "csv" ? ".csv" : format === "xlsx" ? ".xlsx" : ".pdf";
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        handleFileUpload(file, format);
      }
    };
    
    input.click();
  };

  const handleFileUpload = (file: File, format: FileType) => {
    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(2) + " KB");
    
    // Simulate file processing
    setImportState("selected");
    
    setTimeout(() => {
      if (format === "pdf") {
        // Simulate PDF error
        setImportState("error");
        toast.error("Erro ao ler arquivo PDF. Tente CSV ou Excel.");
      } else {
        // Simulate successful read
        generateMockTransactions();
        setDetectedPeriod("01/03/2026 a 18/03/2026");
        setImportState("preview");
        toast.success("Arquivo lido com sucesso!");
      }
    }, 1500);
  };

  const generateMockTransactions = () => {
    const mockData: Transaction[] = [
      {
        id: 1,
        date: "15/03/2026",
        description: "Transferência recebida - Empresa XYZ Ltda",
        amount: 8500.0,
        type: "income",
        category: "Salário",
        selected: true,
      },
      {
        id: 2,
        date: "14/03/2026",
        description: "Compra cartão débito - Supermercado Extra",
        amount: -456.8,
        type: "expense",
        category: "Alimentação",
        selected: true,
      },
      {
        id: 3,
        date: "12/03/2026",
        description: "PIX recebido - João Silva",
        amount: 1200.0,
        type: "income",
        category: "Freelance",
        selected: true,
      },
      {
        id: 4,
        date: "10/03/2026",
        description: "Débito automático - Aluguel Imóvel",
        amount: -1800.0,
        type: "expense",
        category: "Moradia",
        selected: true,
      },
      {
        id: 5,
        date: "08/03/2026",
        description: "Compra cartão crédito - Netflix",
        amount: -39.9,
        type: "expense",
        category: "Lazer",
        selected: true,
      },
      {
        id: 6,
        date: "06/03/2026",
        description: "Compra débito - Posto Shell",
        amount: -180.0,
        type: "expense",
        category: "Transporte",
        selected: true,
      },
      {
        id: 7,
        date: "05/03/2026",
        description: "PIX enviado - Uber",
        amount: -45.5,
        type: "expense",
        category: "Transporte",
        selected: true,
      },
      {
        id: 8,
        date: "03/03/2026",
        description: "Compra débito - Farmácia Drogasil",
        amount: -125.3,
        type: "expense",
        category: "Saúde",
        selected: true,
      },
    ];

    setTransactions(mockData);
  };

  const toggleTransaction = (id: number) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, selected: !t.selected } : t))
    );
  };

  const handleImport = () => {
    const selectedTransactions = transactions.filter((t) => t.selected);
    
    if (selectedTransactions.length === 0) {
      toast.error("Selecione pelo menos uma transação para importar");
      return;
    }

    setImportState("success");
    toast.success(`${selectedTransactions.length} transações importadas com sucesso!`);
    
    setTimeout(() => {
      navigate("/history");
    }, 2000);
  };

  const handleReset = () => {
    setImportState("empty");
    setSelectedFormat(null);
    setFileName("");
    setFileSize("");
    setDetectedPeriod("");
    setTransactions([]);
  };

  const selectedCount = transactions.filter((t) => t.selected).length;
  const totalIncome = transactions
    .filter((t) => t.selected && t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = Math.abs(
    transactions
      .filter((t) => t.selected && t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
  );

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto pb-24">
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
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-800">
              Importar Extrato
            </h1>
          </div>
        </div>
        <p className="text-slate-600 text-center">
          Importe movimentações do banco e revise antes de salvar
        </p>
      </motion.div>

      {/* Success State */}
      {importState === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Importação Concluída!
          </h2>
          <p className="text-slate-600 text-center mb-6">
            {selectedCount} transações foram adicionadas ao seu histórico
          </p>
          <div className="w-full bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-600">Receitas</span>
              <span className="font-semibold text-green-600">
                +R$ {totalIncome.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Despesas</span>
              <span className="font-semibold text-red-600">
                -R$ {totalExpense.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Empty State - Format Selection */}
      {importState === "empty" && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Selecione o formato do arquivo
            </h3>

            <div className="space-y-3">
              {fileFormats.map((format, index) => {
                const Icon = format.icon;
                
                return (
                  <motion.button
                    key={format.type}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    onClick={() => handleFileSelect(format.type)}
                    className={`w-full bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all text-left ${
                      !format.recommended ? "opacity-75" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${format.bgColor} rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${format.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-slate-800">
                            {format.title}
                          </p>
                          {format.recommended && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                              Recomendado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500">
                          {format.description}
                        </p>
                      </div>
                      <Upload className="w-5 h-5 text-slate-400" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">
                    Formatos Recomendados
                  </p>
                  <p className="text-sm text-blue-700">
                    CSV e Excel garantem melhor precisão na leitura dos dados.
                    Você poderá revisar todas as transações antes de importar.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-900 mb-1">
                    Atenção com PDF
                  </p>
                  <p className="text-sm text-amber-700">
                    Arquivos PDF podem exigir mais revisão manual devido às
                    variações de formato entre bancos.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Selected State - Processing */}
      {importState === "selected" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
            <FileText className="w-10 h-10 text-blue-600 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Processando arquivo...
          </h2>
          <p className="text-slate-600 text-center mb-6">{fileName}</p>
          <div className="w-full max-w-xs h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
            />
          </div>
        </motion.div>
      )}

      {/* Error State */}
      {importState === "error" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <X className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Erro na leitura
          </h2>
          <p className="text-slate-600 text-center mb-6">
            Não foi possível processar o arquivo {fileName}
          </p>
          
          <div className="w-full bg-red-50 rounded-2xl p-5 border border-red-200 mb-6">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-900 mb-1">
                  Sugestão
                </p>
                <p className="text-sm text-red-700">
                  Tente exportar seu extrato nos formatos CSV ou Excel (.xlsx)
                  diretamente do seu banco para obter melhores resultados.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg"
          >
            Tentar novamente
          </button>
        </motion.div>
      )}

      {/* Preview State */}
      {importState === "preview" && (
        <>
          {/* File Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg mb-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{fileName}</p>
                  <p className="text-sm text-slate-500">{fileSize}</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <p className="text-xs text-blue-700">Período</p>
                </div>
                <p className="text-sm font-semibold text-blue-900">
                  {detectedPeriod}
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="w-4 h-4 text-purple-600" />
                  <p className="text-xs text-purple-700">Lançamentos</p>
                </div>
                <p className="text-sm font-semibold text-purple-900">
                  {transactions.length} encontrados
                </p>
              </div>
            </div>
          </motion.div>

          {/* Summary Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 rounded-2xl p-5 mb-6 shadow-xl"
          >
            <p className="text-white/90 text-sm mb-3">
              Selecionados para importar ({selectedCount})
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3">
                <p className="text-white/90 text-xs mb-1">Receitas</p>
                <p className="text-white font-semibold">
                  +R$ {totalIncome.toLocaleString("pt-BR")}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3">
                <p className="text-white/90 text-xs mb-1">Despesas</p>
                <p className="text-white font-semibold">
                  -R$ {totalExpense.toLocaleString("pt-BR")}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Transactions List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-slate-800 mb-4">
              Pré-visualização dos Lançamentos
            </h3>

            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.03 }}
                  className={`bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg transition-all ${
                    transaction.selected ? "" : "opacity-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleTransaction(transaction.id)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-colors ${
                        transaction.selected
                          ? "bg-blue-600 border-blue-600"
                          : "border-slate-300"
                      }`}
                    >
                      {transaction.selected && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </button>

                    {/* Icon */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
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

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 text-sm mb-1 truncate">
                        {transaction.description}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-slate-500">
                          {transaction.date}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded-full">
                          {transaction.category}
                        </span>
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="text-right flex-shrink-0">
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
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-slate-200/50 shadow-2xl"
          >
            <div className="max-w-md mx-auto flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 py-4 bg-white border-2 border-slate-300 text-slate-700 font-semibold rounded-2xl"
              >
                Cancelar
              </button>
              <button
                onClick={handleImport}
                disabled={selectedCount === 0}
                className={`flex-1 py-4 rounded-2xl font-semibold shadow-lg ${
                  selectedCount === 0
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                }`}
              >
                Importar ({selectedCount})
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
