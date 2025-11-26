import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { enviarPerguntaModel } from '../services/testeApp';

const TesteTab: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modelResponse, setModelResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputText.trim()) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const resposta = await enviarPerguntaModel(inputText);
      setModelResponse(resposta);
      setIsError(false);
      setIsSubmitted(true);
      setInputText('');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido ao consultar o modelo';
      console.error('Erro detalhado:', error);
      setError(errorMessage);
      setModelResponse(null);
      setIsError(true);
      setIsSubmitted(true);
    }

    setIsSubmitting(false);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setModelResponse(null);
    setInputText('');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
        {!isSubmitted ? (
          <>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">O que tem em mente?</h3>
            <p className="text-gray-600 mb-6">Compartilhe seus pensamentos conosco</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Digite aqui suas ideias..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg
                    focus:ring-2 focus:ring-purple-500 focus:border-transparent
                    resize-none transition-all"
                  rows={8}
                  disabled={isSubmitting}
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!inputText.trim() || isSubmitting}
                  className="flex items-center space-x-2 px-6 py-3
                    bg-gradient-to-r from-purple-600 to-blue-600 text-white
                    rounded-lg hover:from-purple-700 hover:to-blue-700
                    transition-all font-medium shadow-lg hover:shadow-xl
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar'}</span>
                </button>
              </div>
            </form>
          </>
        ) : isError ? (
          <div className="text-center py-12 animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-orange-600
                rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>

            <h3 className="text-3xl font-bold text-red-600 mb-2">Erro ao processar</h3>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-red-800 text-sm">
                <span className="font-semibold">Detalhes:</span> {error}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2 text-red-600 hover:bg-red-50
                rounded-lg transition-colors font-medium"
            >
              Tentar novamente
            </button>
          </div>
        ) : (
          <div className="text-center py-12 animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600
                rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-2">Resposta do Modelo</h3>

            <p className="text-gray-700 mb-6 whitespace-pre-line">
              {modelResponse}
            </p>

            <button
              onClick={handleReset}
              className="px-6 py-2 text-purple-600 hover:bg-purple-50
                rounded-lg transition-colors font-medium"
            >
              Enviar outra mensagem
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TesteTab;
