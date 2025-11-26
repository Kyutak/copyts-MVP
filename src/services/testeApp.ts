import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function askModel(question: string): Promise<string> {
  const HF_API_KEY = process.env.NEXT_PUBLIC_HF_API;

  if (!HF_API_KEY) {
    throw new Error("A chave NEXT_PUBLIC_HF_API não foi encontrada no .env.local");
  }

  const response = await fetch("https://api.fireworks.ai/inference/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${HF_API_KEY}`,
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "user", content: question }
      ]
    })
  });

  const data = await response.json();

  return data.choices?.[0]?.message?.content ?? "Sem resposta";
}

export async function enviarPerguntaModel(text: string): Promise<string> {
  try {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      throw new Error('Você precisa estar autenticado');
    }

    const apiUrl = `${supabaseUrl}/functions/v1/process-teste-input`;

    console.log('Enviando para edge function:', apiUrl);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${session.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    console.log('Status da resposta:', response.status);

    const result = await response.json();
    console.log('Resposta da edge function:', result);

    if (!response.ok) {
      const errorMessage = result.details || result.error || `Erro HTTP ${response.status}`;
      throw new Error(errorMessage);
    }

    if (result.error) {
      throw new Error(result.error);
    }

    return 'Mensagem processada com sucesso!';
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('Erro ao enviar pergunta:', errorMessage, error);
    throw new Error(errorMessage);
  }
}