import React from 'react';
import { X, Sparkles, Clock } from 'lucide-react';

interface ComingSoonModalProps {
  feature: string;
  onClose: () => void;
}

const ComingSoonModal: React.FC<ComingSoonModalProps> = ({ feature, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Em Breve</h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h4 className="text-2xl font-bold text-gray-900 mb-2">
            {feature}
          </h4>
          
          <p className="text-gray-600 mb-6">
            Estamos trabalhando duro para trazer esta funcionalidade para você. 
            Fique ligado nas próximas atualizações!
          </p>

          <div className="bg-purple-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center space-x-2 text-purple-700">
              <Clock className="w-5 h-5" />
              <span className="font-medium">Lançamento previsto: Q2 2025</span>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-semibold text-gray-900">O que está por vir:</h5>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Analytics avançados de performance</li>
              <li>• Templates personalizáveis</li>
              <li>• Integrações com redes sociais</li>
              <li>• IA ainda mais inteligente</li>
              <li>• Colaboração em equipe</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonModal;