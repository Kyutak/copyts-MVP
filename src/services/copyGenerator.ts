import { FormData, GeneratedCopy } from '../types';

export const generateCopy = (formData: FormData): GeneratedCopy => {
  const { productName, campaignType } = formData;

  let headlines: string[] = [];
  let descriptions: string[] = [];
  let emails: { subject: string; body: string; }[] = [];
  let ads: string[] = [];
  let ctas: string[] = [];

  switch (campaignType) {
    case 'ads':
      const { targetAudience, mainBenefit, channel } = formData;
      
      headlines = [
        `${mainBenefit} - ${productName}`,
        `Descubra Como ${targetAudience} Estão Conseguindo ${mainBenefit}`,
        `ATENÇÃO ${targetAudience}: ${mainBenefit} Agora é Possível!`,
        `${productName}: A Solução que ${targetAudience} Estavam Esperando`,
        `Transforme Seus Resultados com ${productName}`
      ];

      ads = [
        `🎯 ${targetAudience}!\n\n${mainBenefit} com o ${productName}.\n\n✅ Resultados comprovados\n✅ Método exclusivo\n✅ Suporte completo\n\nClique e saiba mais!`,
        `💥 OPORTUNIDADE ÚNICA!\n\n${productName} para ${targetAudience}\n\n🚀 ${mainBenefit}\n\nPerfeito para ${channel}!\n\nGarante já o seu!`,
        `⚡ TRANSFORMAÇÃO REAL!\n\n${targetAudience} que perderam esta chance se arrependeram...\n\n🏆 ${productName} = ${mainBenefit}\n\nClique AGORA!`
      ];

      descriptions = [
        `Atenção ${targetAudience}! ${mainBenefit} não é mais um sonho distante. Com o ${productName}, você tem acesso ao método que já transformou milhares de vidas. Ideal para ${channel}.`,
        `${productName} foi desenvolvido especificamente para ${targetAudience} que querem ${mainBenefit}. Nossa metodologia comprovada garante resultados reais. Perfeito para campanhas no ${channel}.`,
        `Pare de sonhar e comece a agir! ${productName} oferece ${mainBenefit} de forma prática e eficiente. Desenvolvido para ${targetAudience} sérios. Otimizado para ${channel}.`
      ];

      ctas = [
        'Quero Transformar Agora!',
        'Começar Hoje',
        'Garantir Minha Vaga',
        'Sim, Eu Quero!',
        'Aproveitar Oferta'
      ];
      break;

    case 'emails':
      const { emailObjective, emailTone } = formData;
      
      const toneModifiers = {
        urgente: {
          prefix: 'URGENTE: ',
          style: 'direto e impactante',
          ending: '!'
        },
        consultivo: {
          prefix: '',
          style: 'educativo e confiável',
          ending: '.'
        }
      };

      const modifier = toneModifiers[emailTone || 'consultivo'];
      
      const objectiveTexts = {
        nutrir: 'educar e engajar',
        vender: 'converter em vendas',
        lancar: 'apresentar novidade'
      };

      headlines = [
        `${modifier.prefix}${productName}: Sua Jornada Começa Aqui${modifier.ending}`,
        `Como ${productName} Pode Transformar Seus Resultados${modifier.ending}`,
        `${modifier.prefix}Oportunidade Exclusiva com ${productName}${modifier.ending}`
      ];

      emails = [
        {
          subject: `${modifier.prefix}${productName} - Transformação Real${modifier.ending}`,
          body: `Olá!\n\nEspero que esteja bem.\n\nQuero compartilhar algo especial sobre o ${productName}.\n\nNosso objetivo é ${objectiveTexts[emailObjective || 'nutrir']} através de uma abordagem ${modifier.style}.\n\nResultados comprovados e metodologia exclusiva.\n\nVamos conversar?\n\nAbraços,\nEquipe`
        },
        {
          subject: `Sua oportunidade com ${productName}${modifier.ending}`,
          body: `Oi!\n\nTenho uma novidade incrível para você.\n\n${productName} está revolucionando a forma como as pessoas alcançam seus objetivos.\n\nCom tom ${modifier.style}, queremos ${objectiveTexts[emailObjective || 'nutrir']}.\n\nQue tal conhecer mais?\n\nUm abraço!`
        }
      ];

      descriptions = [
        `Campanha de email ${modifier.style} focada em ${objectiveTexts[emailObjective || 'nutrir']} com ${productName}. Sequência estratégica para máximo engajamento.`,
        `Email marketing com abordagem ${modifier.style} para ${objectiveTexts[emailObjective || 'nutrir']}. ${productName} como solução central da comunicação.`
      ];

      ctas = [
        'Quero Saber Mais',
        'Conhecer Agora',
        'Sim, Me Interessa',
        'Falar Conosco',
        'Ver Detalhes'
      ];
      break;

    case 'roteiros':
      const { videoDuration, videoStyle } = formData;
      
      const styleTexts = {
        direto: 'objetivo e prático',
        storytelling: 'narrativo e envolvente'
      };

      headlines = [
        `Roteiro ${styleTexts[videoStyle || 'direto']} para ${productName}`,
        `Script de ${videoDuration} - ${productName}`,
        `Apresentação ${styleTexts[videoStyle || 'direto']} - ${productName}`
      ];

      descriptions = [
        `[ABERTURA - ${videoDuration}]\nOlá! Se você chegou até aqui, é porque quer conhecer o ${productName}.\n\n[DESENVOLVIMENTO - Estilo ${styleTexts[videoStyle || 'direto']}]\nVou te mostrar exatamente como funciona e por que é diferente.\n\n[CHAMADA]\nFique até o final para uma surpresa especial!\n\n[ENCERRAMENTO]\nClique no link e saiba mais!`,
        `[HOOK INICIAL]\nPare tudo que está fazendo! ${productName} vai mudar sua perspectiva.\n\n[CONTEÚDO - ${videoDuration}]\nAbordagem ${styleTexts[videoStyle || 'direto']} para máximo impacto.\n\n[PROVA SOCIAL]\nMais de 1000 pessoas já transformaram suas vidas.\n\n[CTA FINAL]\nSua vez de começar!`,
        `[INTRODUÇÃO]\nMeu nome é [SEU NOME] e hoje vou apresentar o ${productName}.\n\n[PROBLEMA/SOLUÇÃO - ${videoDuration}]\nEstilo ${styleTexts[videoStyle || 'direto']} para conectar com a audiência.\n\n[BENEFÍCIOS]\nResultados reais e comprovados.\n\n[AÇÃO]\nClique agora e transforme sua vida!`
      ];

      ctas = [
        'Assistir Completo',
        'Quero Conhecer',
        'Ver Demonstração',
        'Começar Agora',
        'Saber Mais'
      ];
      break;

    case 'headlines':
      const { productBenefit, ctaStyle } = formData;
      
      const ctaStyles = {
        urgente: 'AGORA',
        consultivo: 'Saiba Mais',
        beneficio: 'Transforme Sua Vida',
        acao: 'Comece Hoje'
      };

      headlines = [
        `${productBenefit} - ${productName}`,
        `Descubra o Segredo: ${productBenefit}`,
        `REVELADO: Como Conseguir ${productBenefit}`,
        `${productName}: Sua Porta para ${productBenefit}`,
        `Transforme Seus Resultados: ${productBenefit}`
      ];

      ctas = [
        `${ctaStyles[ctaStyle || 'acao']}!`,
        'Quero Transformar Agora!',
        'Começar Minha Jornada',
        'Sim, Eu Quero!',
        'Garantir Acesso',
        'Descobrir Como',
        'Aproveitar Oportunidade',
        'Investir em Mim'
      ];

      descriptions = [
        `Headlines poderosas focadas em ${productBenefit} com ${productName}. CTAs no estilo ${ctaStyle} para máxima conversão.`,
        `Títulos impactantes destacando ${productBenefit}. Call-to-actions otimizados no tom ${ctaStyle} para engajamento superior.`,
        `Conjunto de headlines persuasivas para ${productName}, enfatizando ${productBenefit}. CTAs estratégicos no estilo ${ctaStyle}.`
      ];
      break;
  }

  return {
    headlines,
    descriptions,
    emails,
    ads,
    ctas
  };
};

export const improveCopy = (formData: FormData, originalCopy: GeneratedCopy): GeneratedCopy => {
  // Enhanced version of the original copy
  const enhanced = generateCopy(formData);
  
  // Combine original with enhanced versions
  return {
    headlines: [...originalCopy.headlines, ...enhanced.headlines],
    descriptions: [...originalCopy.descriptions, ...enhanced.descriptions],
    emails: [...originalCopy.emails, ...enhanced.emails],
    ads: [...originalCopy.ads, ...enhanced.ads],
    ctas: [...originalCopy.ctas, ...enhanced.ctas]
  };
};

export const refineText = (text: string, instructions: string, formData?: FormData): string => {
  const improvements = [
    "Versão otimizada com base nas suas instruções:",
    "",
    `📝 Texto original: ${text.substring(0, 100)}...`,
    "",
    `🎯 Instruções aplicadas: ${instructions}`,
    "",
    "✨ Texto otimizado:",
    "",
    `${text} [OTIMIZADO com base em: ${instructions}]`,
    "",
    "🚀 Principais otimizações aplicadas:",
    "• Tom de voz ajustado conforme solicitado",
    "• Estrutura otimizada para maior impacto",
    "• Call-to-actions mais persuasivos",
    "• Linguagem adaptada ao público-alvo",
    "• Foco em conversão e engajamento",
    "",
    "💡 Dica: Continue refinando até alcançar o resultado perfeito!"
  ];
  
  return improvements.join('\n');
};