import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  History, 
  Settings, 
  LogOut, 
  User, 
  Crown,
  MessageSquare,
  Bell,
  TrendingUp,
  FileText,
  Zap,
  RefreshCw
} from 'lucide-react';
import { User as UserType, CopyHistory } from '../types';
import InputForm from './InputForm';
import CopyResults from './CopyResults';
import CopyHistoryComponent from './CopyHistory';
import ImproveCopyPage from './ImproveCopyPage';
import FeedbackModal from './FeedbackModal';
import ComingSoonModal from './ComingSoonModal';
import UpgradeModal from './UpgradeModal';
import TesteTab from './TesteTab';
import { FormData, GeneratedCopy } from '../types';

interface DashboardProps {
  user: UserType;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'create' | 'history' | 'improve' | 'settings' | 'teste'>('create');
  const [formData, setFormData] = useState<FormData | null>(null);
  const [generatedCopy, setGeneratedCopy] = useState<GeneratedCopy | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyHistory, setCopyHistory] = useState<CopyHistory[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [comingSoonFeature, setComingSoonFeature] = useState('');
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [copyToImproveFromResults, setCopyToImproveFromResults] = useState<string | null>(null);
  const [formDataForImprovement, setFormDataForImprovement] = useState<FormData | null>(null);

  const handleFormSubmit = async (data: FormData) => {
    setIsGenerating(true);
    setFormData(data);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const { generateCopy } = await import('../services/copyGenerator');
    const copy = generateCopy(data);
    setGeneratedCopy(copy);
    setIsGenerating(false);

    // Add to history
    const newHistory: CopyHistory = {
      id: Date.now().toString(),
      formData: data,
      generatedCopy: copy,
      createdAt: new Date()
    };
    setCopyHistory(prev => [newHistory, ...prev]);
  };

  const handleImproveCopy = async () => {
    if (!formData || !generatedCopy) return;
    
    // Combine generated copy into a single text for improvement
    const combinedCopy = [
      '=== HEADLINES ===',
      ...generatedCopy.headlines,
      '',
      '=== DESCRIÇÕES ===',
      ...generatedCopy.descriptions,
      '',
      '=== EMAILS ===',
      ...generatedCopy.emails.map(email => `Assunto: ${email.subject}\n\n${email.body}`),
      '',
      '=== ANÚNCIOS ===',
      ...generatedCopy.ads,
      '',
      '=== CALL-TO-ACTIONS ===',
      ...generatedCopy.ctas
    ].join('\n');
    
    setCopyToImproveFromResults(combinedCopy);
    setFormDataForImprovement(formData);
    setActiveTab('improve');
  };

  const handleReset = () => {
    setFormData(null);
    setGeneratedCopy(null);
    setIsGenerating(false);
    setActiveTab('create');
  };

  const handleComingSoon = (feature: string) => {
    setComingSoonFeature(feature);
    setShowComingSoon(true);
  };

  const sidebarItems = [
    { id: 'create', label: 'Nova Campanha', icon: Plus, active: true },
    { id: 'improve', label: 'Otimizar Campanha', icon: RefreshCw, active: true },
    { id: 'history', label: 'Histórico', icon: History, active: true },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp, active: false },
    { id: 'templates', label: 'Templates', icon: FileText, active: false },
    { id: 'integrations', label: 'Integrações', icon: Zap, active: false },
    { id: 'teste', label: 'Teste', icon: MessageSquare, active: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Copyts
              </h1>
              <p className="text-xs text-gray-500">Dashboard</p>
            </div>
          </div>
        </div>

        {/* User Info and Navigation - Flex container */}
        <div className="flex-1 flex flex-col">
          {/* User Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{user.name}</p>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span className="text-xs text-gray-500 capitalize">{user.plan}</span>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Campanhas geradas</span>
                <span>{user.copiesGenerated}/{user.maxCopies}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                  style={{ width: `${(user.copiesGenerated / user.maxCopies) * 40}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2 flex-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.active) {
                    setActiveTab(item.id as any);
                  } else {
                    handleComingSoon(item.label);
                  }
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === item.id && item.active
                    ? 'bg-purple-100 text-purple-700'
                    : item.active
                    ? 'text-gray-700 hover:bg-gray-100'
                    : 'text-gray-400 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {!item.active && (
                  <span className="ml-auto text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                    Em breve
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-200 mt-auto">
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {activeTab === 'create' ? 'Nova Campanha' :
                 activeTab === 'improve' ? 'Otimizar Campanha' :
                 activeTab === 'history' ? 'Histórico de Campanhas' :
                 activeTab === 'teste' ? 'Teste' :
                 'Configurações'}
              </h2>
              <p className="text-gray-600">
                {activeTab === 'create' ? 'Crie campanhas de alta conversão' :
                 activeTab === 'improve' ? 'Aprimore suas campanhas existentes' :
                 activeTab === 'history' ? 'Suas campanhas anteriores' :
                 activeTab === 'teste' ? 'Compartilhe suas ideias' :
                 'Gerencie sua conta'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFeedback(true)}
                className="flex items-center space-x-2 px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Feedback</span>
              </button>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveTab('settings')}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Settings className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleComingSoon('Notificações')}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Bell className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setShowUpgrade(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-medium shadow-lg hover:shadow-xl"
                >
                  <Crown className="w-4 h-4" />
                  <span>Seja pro</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === 'create' && (
            <>
              {!formData ? (
                <InputForm onSubmit={handleFormSubmit} />
              ) : (
                <CopyResults 
                  formData={formData}
                  generatedCopy={generatedCopy}
                  isGenerating={isGenerating || isImproving}
                  onReset={handleReset}
                  onImprove={handleImproveCopy}
                />
              )}
            </>
          )}

          {activeTab === 'improve' && (
            <ImproveCopyPage 
              initialCopyText={copyToImproveFromResults || ''}
              initialFormData={formDataForImprovement}
              onReset={() => {
                setCopyToImproveFromResults(null);
                setFormDataForImprovement(null);
              }}
            />
          )}

          {activeTab === 'history' && (
            <CopyHistoryComponent 
              history={copyHistory}
              onSelectCopy={(copy) => {
                setFormData(copy.formData);
                setGeneratedCopy(copy.generatedCopy);
                setActiveTab('create');
              }}
            />
          )}

          {activeTab === 'teste' && (
            <TesteTab />
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl">
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Configurações da Conta</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                    <input
                      type="text"
                      value={user.name}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={user.email}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Plano</label>
                    <div className="flex items-center space-x-2">
                      <Crown className="w-5 h-5 text-yellow-500" />
                      <span className="capitalize font-medium">{user.plan}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} />
      )}

      {showComingSoon && (
        <ComingSoonModal 
          feature={comingSoonFeature}
          onClose={() => setShowComingSoon(false)} 
        />
      )}

      {showUpgrade && (
        <UpgradeModal onClose={() => setShowUpgrade(false)} />
      )}
    </div>
  );
};

export default Dashboard;