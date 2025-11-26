import React from 'react';
import { Clock, FileText, Eye } from 'lucide-react';
import { CopyHistory } from '../types';

interface CopyHistoryProps {
  history: CopyHistory[];
  onSelectCopy: (copy: CopyHistory) => void;
}

const CopyHistoryComponent: React.FC<CopyHistoryProps> = ({ history, onSelectCopy }) => {
  if (history.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Nenhuma campanha criada ainda</h3>
        <p className="text-gray-500">Suas campanhas aparecerão aqui após serem geradas</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((item) => (
        <div key={item.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {item.formData.productName}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.formData.niche} • {item.formData.targetAudience}
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{item.createdAt.toLocaleDateString('pt-BR')}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {item.generatedCopy.headlines.length}
              </div>
              <div className="text-xs text-gray-500">Headlines</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {item.generatedCopy.descriptions.length}
              </div>
              <div className="text-xs text-gray-500">Descrições</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {item.generatedCopy.emails.length}
              </div>
              <div className="text-xs text-gray-500">Emails</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {item.generatedCopy.ads.length}
              </div>
              <div className="text-xs text-gray-500">Anúncios</div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {item.optimized && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-2">
                  ✨ Otimizada
                </span>
              )}
              <span className="font-medium">Tipo:</span> {
                item.formData.campaignType === 'ads' ? 'Ads' :
                item.formData.campaignType === 'roteiros' ? 'Roteiros/VSL' :
                item.formData.campaignType === 'emails' ? 'E-mails' :
                item.formData.campaignType === 'headlines' ? 'Headlines & CTAs' :
                item.formData.campaignType
              }
            </div>
            <button
              onClick={() => onSelectCopy(item)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              <Eye className="w-4 h-4" />
              <span>Ver Campanha</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CopyHistoryComponent;