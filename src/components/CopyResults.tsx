import React, { useState } from 'react';
import { Copy, Check, Loader2, RefreshCw } from 'lucide-react';
import { FormData, GeneratedCopy } from '../types';

interface CopyResultsProps {
  formData: FormData;
  generatedCopy: GeneratedCopy | null;
  isGenerating: boolean;
  onReset?: () => void;
  onImprove?: () => void;
}

const CopyResults: React.FC<CopyResultsProps> = ({ formData, generatedCopy, isGenerating, onReset, onImprove }) => {
  const [copiedIndex, setCopiedIndex] = useState<{ type: string; index: number } | null>(null);

  const copyToClipboard = async (text: string, type: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex({ type, index });
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const CopyButton: React.FC<{ text: string; type: string; index: number }> = ({ text, type, index }) => {
    const isCopied = copiedIndex?.type === type && copiedIndex?.index === index;
    
    return (
      <button
        onClick={() => copyToClipboard(text, type, index)}
        className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
        title="Copiar texto"
      >
        {isCopied ? (
          <Check className="w-4 h-4 text-green-600" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    );
  };

  // Função para determinar quais seções mostrar baseado no tipo de campanha
  const shouldShowSection = (sectionType: string) => {
    switch (formData.campaignType) {
      case 'ads':
        return ['headlines', 'ads'].includes(sectionType);
      case 'emails':
        return sectionType === 'emails';
      case 'roteiros':
        return sectionType === 'descriptions'; // Roteiros aparecem como descrições
      case 'headlines':
        return ['headlines', 'ctas'].includes(sectionType);
      default:
        return true;
    }
  };

  if (isGenerating) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-purple-100 p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Gerando sua copy personalizada...
            </h3>
            <p className="text-gray-600 mb-6">
              Nossa IA está analisando suas informações e criando textos de alta conversão
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!generatedCopy) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Sua Campanha Está Pronta! 🎉
        </h2>
        <p className="text-gray-600">
          Aqui estão os conteúdos gerados para <span className="font-semibold text-purple-600">{formData.productName}</span>
        </p>
        
        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-6">
          {onReset && (
            <button
              onClick={onReset}
              className="px-6 py-3 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors font-medium flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Nova Campanha</span>
            </button>
          )}
          {onImprove && (
            <button
              onClick={onImprove}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-medium flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <span>✨</span>
              <span>Otimizar Campanha</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Headlines - apenas para ads e headlines */}
        {shouldShowSection('headlines') && (
          <div className="bg-white rounded-xl shadow-lg border border-purple-100 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
              <h3 className="text-xl font-bold text-white">Headlines Impactantes</h3>
            </div>
            <div className="p-6 space-y-4">
              {generatedCopy.headlines.map((headline, index) => (
                <div key={index} className="group">
                  <div className="flex justify-between items-start">
                    <p className="text-gray-800 font-medium leading-relaxed flex-1 pr-2">
                      {headline}
                    </p>
                    <CopyButton text={headline} type="headline" index={index} />
                  </div>
                  {index < generatedCopy.headlines.length - 1 && <hr className="border-gray-100" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Descriptions/Roteiros - apenas para roteiros */}
        {shouldShowSection('descriptions') && (
          <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
              <h3 className="text-xl font-bold text-white">
                {formData.campaignType === 'roteiros' ? 'Roteiros/Scripts' : 'Descrições Persuasivas'}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {generatedCopy.descriptions.map((description, index) => (
                <div key={index} className="group">
                  <div className="flex justify-between items-start">
                    <p className="text-gray-700 leading-relaxed flex-1 pr-2 whitespace-pre-line">
                      {description}
                    </p>
                    <CopyButton text={description} type="description" index={index} />
                  </div>
                  {index < generatedCopy.descriptions.length - 1 && <hr className="border-gray-100" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Email Marketing - apenas para emails */}
        {shouldShowSection('emails') && (
          <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4">
              <h3 className="text-xl font-bold text-white">Email Marketing</h3>
            </div>
            <div className="p-6 space-y-6">
              {generatedCopy.emails.map((email, index) => (
                <div key={index} className="group border border-gray-100 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-gray-900">Assunto:</h4>
                    <CopyButton text={email.subject} type="email-subject" index={index} />
                  </div>
                  <p className="text-gray-800 font-medium mb-4">{email.subject}</p>
                  
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-gray-900">Corpo:</h4>
                    <CopyButton text={email.body} type="email-body" index={index} />
                  </div>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{email.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ads - apenas para ads */}
        {shouldShowSection('ads') && (
          <div className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
              <h3 className="text-xl font-bold text-white">Anúncios</h3>
            </div>
            <div className="p-6 space-y-4">
              {generatedCopy.ads.map((ad, index) => (
                <div key={index} className="group">
                  <div className="flex justify-between items-start">
                    <p className="text-gray-700 leading-relaxed flex-1 pr-2 whitespace-pre-line">
                      {ad}
                    </p>
                    <CopyButton text={ad} type="ad" index={index} />
                  </div>
                  {index < generatedCopy.ads.length - 1 && <hr className="border-gray-100" />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Call-to-Actions - apenas para headlines */}
      {shouldShowSection('ctas') && (
        <div className="bg-white rounded-xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
            <h3 className="text-xl font-bold text-white">Call-to-Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {generatedCopy.ctas.map((cta, index) => (
                <div key={index} className="group">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg flex justify-between items-center">
                    <span className="font-semibold">{cta}</span>
                    <CopyButton text={cta} type="cta" index={index} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CopyResults;