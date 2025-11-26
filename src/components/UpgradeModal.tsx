import React, { useState } from 'react';
import { X, Crown, Check, Sparkles } from 'lucide-react';

interface UpgradeModalProps {
  onClose: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose }) => {
  const [showInterest, setShowInterest] = useState(false);

  const handleUpgradeInterest = () => {
    setShowInterest(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (showInterest) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Perfeito!</h3>
          <p className="text-gray-600">
            Entraremos em contato em breve com as melhores opções de upgrade para você.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Upgrade Premium</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h4 className="text-3xl font-bold text-gray-900 mb-2">
              Desbloqueie Todo o Potencial
            </h4>
            <p className="text-gray-600 text-lg">
              Leve suas campanhas para o próximo nível com recursos premium
            </p>
          </div>

          {/* Current vs Premium Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Current Plan */}
            <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
              <div className="text-center mb-4">
                <h5 className="text-xl font-bold text-gray-700 mb-2">Plano Atual</h5>
                <div className="text-3xl font-bold text-gray-600">Free</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">50 campanhas/mês</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">4 tipos de campanha</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-5 h-5 text-gray-400">✗</div>
                  <span className="text-gray-500">Histórico limitado</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-5 h-5 text-gray-400">✗</div>
                  <span className="text-gray-500">Suporte básico</span>
                </li>
              </ul>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-300 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  RECOMENDADO
                </span>
              </div>
              <div className="text-center mb-4">
                <h5 className="text-xl font-bold text-gray-900 mb-2">Pro</h5>
                <div className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  Pro
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">500 campanhas/mês</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">Todos os tipos + novos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">Histórico completo</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">Analytics básicos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">Templates premium</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-900 font-medium">Suporte prioritário</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pro Features Highlight */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-8">
            <h5 className="text-lg font-bold text-gray-900 mb-4 text-center">
              🚀 Recursos Exclusivos Pro
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-gray-700">IA mais avançada</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-gray-700">Otimização automática</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">Análises detalhadas</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-gray-700">Integrações avançadas</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
            >
              Talvez Depois
            </button>
            <button
              onClick={handleUpgradeInterest}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <Crown className="w-5 h-5" />
              <span>Quero Fazer Upgrade para Pro</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;