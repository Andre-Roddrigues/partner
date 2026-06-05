import { Check } from "lucide-react";

interface ConfirmationModalProps {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

export default function ConfirmationModal({ showModal, setShowModal }: ConfirmationModalProps) {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl border border-white/20">
        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 mb-4">
          <Check className="text-blue-500 text-3xl" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mt-4">Cadastro concluído!</h3>
        <p className="mt-3 text-gray-600">
          Sua sessão de mentoria foi registrada com sucesso e já está disponível para agendamento.
        </p>
        <div className="mt-6">
          <button
            onClick={() => setShowModal(false)}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-medium hover:opacity-90 transition duration-200 w-full"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}