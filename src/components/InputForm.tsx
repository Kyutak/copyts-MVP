import React, { useState } from 'react';
import { ArrowRight, Sparkles, Target, Video, Mail, Type, ArrowLeft, Tag } from 'lucide-react';
import { FormData } from '../types';

interface InputFormProps {
  onSubmit: (data: FormData) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [selectedCampaignType, setSelectedCampaignType] = useState<string>('');
  const [formData, setFormData] = useState<FormData>({
    productName: '',
    campaignType: 'ads' as const
  });

  const campaignTypes = [
    {
      id: 'ads',
      title: 'Ads',
      description: 'Anúncios para redes sociais e Google',
      icon: Target,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'roteiros',
      title: 'Roteiros/VSL',
      description: 'Scripts para vídeos e apresentações',
      icon: Video,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'emails',
      title: 'E-mails',
      description: 'Campanhas de email marketing',
      icon: Mail,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'headlines',
      title: 'Headlines & CTAs',
      description: 'Títulos e chamadas para ação',
      icon: Type,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const handleCampaignTypeSelect = (type: string) => {
    setSelectedCampaignType(type);
    setFormData(prev => ({
      productName: '',
      campaignType: type as FormData['campaignType']
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBack = () => {
    setSelectedCampaignType('');
    setFormData({
      productName: '',
      campaignType: 'ads' as const
    });
  };

  const isFormValid = () => {
    if (!formData.productName || !formData.keywords) return false;
    
    switch (selectedCampaignType) {
      case 'ads':
        return formData.targetAudience && formData.mainBenefit && formData.channel && formData.adObjective && formData.painPoint;
      case 'emails':
        return formData.emailObjective && formData.emailTone && formData.relationshipStage && formData.emailType;
      case 'roteiros':
        return formData.videoDuration && formData.videoStyle && formData.videoObjective && formData.targetPlatform;
      case 'headlines':
        return formData.productBenefit && formData.ctaStyle && formData.headlineType && formData.urgencyLevel;
      default:
        return false;
    }
  };

  const getCurrentCampaignType = () => {
    return campaignTypes.find(type => type.id === selectedCampaignType);
  };

  // Campaign Type Selection Screen
  if (!selectedCampaignType) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-6">
            <h3 className="text-2xl font-bold text-white mb-2">Criar Nova Campanha</h3>
            <p className="text-purple-100">Selecione o tipo de campanha que deseja criar</p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {campaignTypes.map((type) => {
                const IconComponent = type.icon;
                
                return (
                  <button
                    key={type.id}
                    onClick={() => handleCampaignTypeSelect(type.id)}
                    className="p-8 rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-25 transition-all text-left group hover:shadow-lg"
                  >
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${type.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{type.title}</h4>
                        <p className="text-gray-600">{type.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Detailed Form for Selected Campaign Type
  const currentType = getCurrentCampaignType();
  if (!currentType) return null;

  const IconComponent = currentType.icon;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden">
        <div className={`bg-gradient-to-r ${currentType.color} px-8 py-6`}>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBack}
              className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{currentType.title}</h3>
                <p className="text-white text-opacity-90">{currentType.description}</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Product Name */}
          <div>
            <label htmlFor="productName" className="block text-sm font-semibold text-gray-700 mb-2">
              Nome do Produto/Serviço *
            </label>
            <input
              type="text"
              id="productName"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="Ex: Curso de Marketing Digital"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Keywords */}
          <div>
            <label htmlFor="keywords" className="block text-sm font-semibold text-gray-700 mb-2">
              Palavras-chave *
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="keywords"
                name="keywords"
                value={formData.keywords || ''}
                onChange={handleChange}
                placeholder="Ex: marketing digital, vendas online, empreendedorismo"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                required
              />
            </div>
            <p className="text-sm text-gray-500 mt-1">Separe as palavras-chave por vírgulas</p>
          </div>

          {/* Campaign-specific fields */}
          {selectedCampaignType === 'ads' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="targetAudience" className="block text-sm font-semibold text-gray-700 mb-2">
                    Público-Alvo *
                  </label>
                  <input
                    type="text"
                    id="targetAudience"
                    name="targetAudience"
                    value={formData.targetAudience || ''}
                    onChange={handleChange}
                    placeholder="Ex: Empreendedores de 25-45 anos"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="channel" className="block text-sm font-semibold text-gray-700 mb-2">
                    Canal de Veiculação *
                  </label>
                  <select
                    id="channel"
                    name="channel"
                    value={formData.channel || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o canal</option>
                    <option value="facebook">Facebook</option>
                    <option value="instagram">Instagram</option>
                    <option value="google">Google Ads</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="youtube">YouTube</option>
                    <option value="tiktok">TikTok</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="mainBenefit" className="block text-sm font-semibold text-gray-700 mb-2">
                  Benefício Principal *
                </label>
                <input
                  type="text"
                  id="mainBenefit"
                  name="mainBenefit"
                  value={formData.mainBenefit || ''}
                  onChange={handleChange}
                  placeholder="Ex: Aumente suas vendas em 300%"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="adObjective" className="block text-sm font-semibold text-gray-700 mb-2">
                    Objetivo do Anúncio *
                  </label>
                  <select
                    id="adObjective"
                    name="adObjective"
                    value={formData.adObjective || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o objetivo</option>
                    <option value="awareness">Reconhecimento</option>
                    <option value="consideration">Consideração</option>
                    <option value="conversion">Conversão</option>
                    <option value="retention">Retenção</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                    Orçamento Estimado
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">Selecione o orçamento</option>
                    <option value="low">Até R$ 500/dia</option>
                    <option value="medium">R$ 500 - R$ 2.000/dia</option>
                    <option value="high">Acima de R$ 2.000/dia</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="painPoint" className="block text-sm font-semibold text-gray-700 mb-2">
                  Principal Dor do Cliente *
                </label>
                <textarea
                  id="painPoint"
                  name="painPoint"
                  value={formData.painPoint || ''}
                  onChange={handleChange}
                  placeholder="Ex: Dificuldade em gerar leads qualificados"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  required
                />
              </div>
            </>
          )}

          {selectedCampaignType === 'emails' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="emailObjective" className="block text-sm font-semibold text-gray-700 mb-2">
                    Objetivo *
                  </label>
                  <select
                    id="emailObjective"
                    name="emailObjective"
                    value={formData.emailObjective || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o objetivo</option>
                    <option value="nutrir">Nutrir</option>
                    <option value="vender">Vender</option>
                    <option value="lancar">Lançar</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="emailTone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tom *
                  </label>
                  <select
                    id="emailTone"
                    name="emailTone"
                    value={formData.emailTone || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o tom</option>
                    <option value="urgente">Urgente</option>
                    <option value="consultivo">Consultivo</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="relationshipStage" className="block text-sm font-semibold text-gray-700 mb-2">
                    Estágio do Relacionamento *
                  </label>
                  <select
                    id="relationshipStage"
                    name="relationshipStage"
                    value={formData.relationshipStage || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o estágio</option>
                    <option value="cold">Lead Frio</option>
                    <option value="warm">Lead Aquecido</option>
                    <option value="hot">Lead Quente</option>
                    <option value="customer">Cliente</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="emailType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Email *
                  </label>
                  <select
                    id="emailType"
                    name="emailType"
                    value={formData.emailType || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="welcome">Boas-vindas</option>
                    <option value="educational">Educacional</option>
                    <option value="promotional">Promocional</option>
                    <option value="newsletter">Newsletter</option>
                    <option value="followup">Follow-up</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="emailSequence" className="block text-sm font-semibold text-gray-700 mb-2">
                  Posição na Sequência
                </label>
                <select
                  id="emailSequence"
                  name="emailSequence"
                  value={formData.emailSequence || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                >
                  <option value="">Selecione a posição</option>
                  <option value="first">Primeiro email</option>
                  <option value="middle">Email do meio</option>
                  <option value="last">Último email</option>
                  <option value="standalone">Email único</option>
                </select>
              </div>
            </>
          )}

          {selectedCampaignType === 'roteiros' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="videoDuration" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tempo Médio do Vídeo *
                  </label>
                  <select
                    id="videoDuration"
                    name="videoDuration"
                    value={formData.videoDuration || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione a duração</option>
                    <option value="30s">30 segundos</option>
                    <option value="1min">1 minuto</option>
                    <option value="3min">3 minutos</option>
                    <option value="5min">5 minutos</option>
                    <option value="10min">10 minutos</option>
                    <option value="20min">20+ minutos</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="videoStyle" className="block text-sm font-semibold text-gray-700 mb-2">
                    Estilo *
                  </label>
                  <select
                    id="videoStyle"
                    name="videoStyle"
                    value={formData.videoStyle || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o estilo</option>
                    <option value="direto">Direto</option>
                    <option value="storytelling">Storytelling</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="videoObjective" className="block text-sm font-semibold text-gray-700 mb-2">
                    Objetivo do Vídeo *
                  </label>
                  <select
                    id="videoObjective"
                    name="videoObjective"
                    value={formData.videoObjective || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o objetivo</option>
                    <option value="awareness">Gerar Awareness</option>
                    <option value="education">Educar</option>
                    <option value="conversion">Converter</option>
                    <option value="retention">Reter Clientes</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="targetPlatform" className="block text-sm font-semibold text-gray-700 mb-2">
                    Plataforma Principal *
                  </label>
                  <select
                    id="targetPlatform"
                    name="targetPlatform"
                    value={formData.targetPlatform || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione a plataforma</option>
                    <option value="youtube">YouTube</option>
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="facebook">Facebook</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="website">Site/Landing Page</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="videoHook" className="block text-sm font-semibold text-gray-700 mb-2">
                  Gancho/Hook Desejado
                </label>
                <textarea
                  id="videoHook"
                  name="videoHook"
                  value={formData.videoHook || ''}
                  onChange={handleChange}
                  placeholder="Ex: Pare tudo que está fazendo e veja isso..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                />
              </div>
            </>
          )}

          {selectedCampaignType === 'headlines' && (
            <>
              <div>
                <label htmlFor="productBenefit" className="block text-sm font-semibold text-gray-700 mb-2">
                  Produto + Benefício Principal *
                </label>
                <input
                  type="text"
                  id="productBenefit"
                  name="productBenefit"
                  value={formData.productBenefit || ''}
                  onChange={handleChange}
                  placeholder="Ex: Curso que ensina a triplicar vendas online"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="ctaStyle" className="block text-sm font-semibold text-gray-700 mb-2">
                    Estilo do CTA *
                  </label>
                  <select
                    id="ctaStyle"
                    name="ctaStyle"
                    value={formData.ctaStyle || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o estilo</option>
                    <option value="urgente">Urgente</option>
                    <option value="consultivo">Consultivo</option>
                    <option value="beneficio">Focado em Benefício</option>
                    <option value="acao">Chamada para Ação</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="headlineType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Headline *
                  </label>
                  <select
                    id="headlineType"
                    name="headlineType"
                    value={formData.headlineType || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="question">Pergunta</option>
                    <option value="benefit">Benefício</option>
                    <option value="curiosity">Curiosidade</option>
                    <option value="urgency">Urgência</option>
                    <option value="social-proof">Prova Social</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="urgencyLevel" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nível de Urgência *
                  </label>
                  <select
                    id="urgencyLevel"
                    name="urgencyLevel"
                    value={formData.urgencyLevel || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Selecione o nível</option>
                    <option value="low">Baixo</option>
                    <option value="medium">Médio</option>
                    <option value="high">Alto</option>
                    <option value="extreme">Extremo</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="targetAction" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ação Desejada
                  </label>
                  <select
                    id="targetAction"
                    name="targetAction"
                    value={formData.targetAction || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="">Selecione a ação</option>
                    <option value="click">Clicar</option>
                    <option value="buy">Comprar</option>
                    <option value="signup">Cadastrar</option>
                    <option value="download">Baixar</option>
                    <option value="contact">Entrar em Contato</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={!isFormValid()}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            <Sparkles className="w-5 h-5" />
            <span>Gerar Campanha</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputForm;