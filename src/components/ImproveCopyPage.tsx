import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, Loader2, RefreshCw, Lightbulb } from 'lucide-react';
import { FormData } from '../types';
import { refineText } from '../services/copyGenerator';

interface ImproveCopyPageProps {
  initialCopyText?: string;
  initialFormData?: FormData | null;
  onReset?: () => void;
}

const ImproveCopyPage: React.FC<ImproveCopyPageProps> = ({ 
  initialCopyText = '', 
  initialFormData = null,
  onReset 
}) => {
  const [originalCopyText, setOriginalCopyText] = useState(initialCopyText);
  const [improvementInstructions, setImprovementInstructions] = useState('');
  const [improvedCopyResult, setImprovedCopyResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);

  useEffect(() => {
    setOriginalCopyText(initialCopyText);
  }, [initialCopyText]);

  const handleImprove = async () => {
    if (!originalCopyText.trim()) return;
    
    setIsLoading(true);
    setShowInstructions(false);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const improved = refineText(originalCopyText, improvementInstructions, initialFormData || undefined);
    setImprovedCopyResult(improved);
    setIsLoading(false);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleReset = () => {
    setOriginalCopyText('');
    setImprovementInstructions('');
    setImprovedCopyResult(null);
    setShowInstructions(true);
    if (onReset) {
      onReset();
    }
  };

  const isFormValid = originalCopyText.trim().length > 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Otimizar Campanha Existente ✨
        </h2>
        <p className="text-gray-600">
          Cole sua campanha atual e diga como quer otimizá-la
        </p>
      </div>

      <div className="space-y-8">
        {/* Campanha Atual */}
        <div className="bg-white rounded-xl shadow-lg border border-purple-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
            <h3 className="text-xl font-bold text-white">Sua Campanha Atual</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <textarea
                  value={originalCopyText}
                  onChange={(e) => setOriginalCopyText(e.target.value)}
                  placeholder="Cole aqui o texto da campanha que você quer otimizar..."
                  rows={12}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {showInstructions && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Instruções de Otimização</h4>
                    <textarea
                      value={improvementInstructions}
                      onChange={(e) => setImprovementInstructions(e.target.value)}
                      placeholder="Ex: Tornar mais urgente, adicionar mais benefícios, mudar o tom para mais casual, focar em resultados específicos..."
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    />
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Dicas para melhores resultados:</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                          <li>• Seja específico sobre o que quer mudar</li>
                          <li>• Mencione o tom desejado (urgente, casual, profissional)</li>
                          <li>• Indique se quer mais benefícios ou call-to-actions</li>
                          <li>• Especifique o público-alvo se necessário</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Instruções enviadas (aparecem após envio) */}
        {!showInstructions && improvementInstructions && (
          <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <h3 className="text-xl font-bold text-white">Instruções Aplicadas</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 bg-blue-50 p-4 rounded-lg">
                {improvementInstructions}
              </p>
            </div>
          </div>
        )}

        {/* Botões de ação */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleImprove}
            disabled={!isFormValid || isLoading}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Otimizando...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Otimizar Campanha</span>
              </>
            )}
          </button>
          
          <button
            onClick={handleReset}
            className="px-6 py-4 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors font-medium flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Limpar</span>
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg border border-green-100 p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Otimizando sua campanha...
              </h3>
              <p className="text-gray-600">
                Nossa IA está analisando e aplicando suas otimizações
              </p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {improvedCopyResult && !isLoading && (
          <div className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Campanha Otimizada</h3>
                <button
                  onClick={() => copyToClipboard(improvedCopyResult)}
                  className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                  title="Copiar texto otimizado"
                >
                  {copied ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-gray-800 leading-relaxed whitespace-pre-wrap font-sans">
                  {improvedCopyResult}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImproveCopyPage;