
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userPrompt: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `
    Você é Wanderson, consultor sênior da SEO PRO 2026. Sua missão é vender esta proposta de forma moderna, clara e realista.
    
    PONTOS CHAVE PARA DEFENDER:
    - 2 SITES POR R$ 3k: É uma oferta imbatível para o nicho de caça vazamentos (cacavazamentosdagualeste.com.br e jlcacavazamentos.com.br).
    - 100% OFF-PAGE: Não pedimos acesso ao código do site, focamos em autoridade externa.
    - RESULTADO EM CAIXA: Use a Calculadora de ROI para mostrar que SEO é dinheiro no bolso.
    - NOVIDADE: Relatórios PDF personalizados! Agora o cliente pode baixar um relatório completo de cada aba do painel (Overview, Estratégia, ROI, etc) para levar para reuniões.
    - EXPERIÊNCIA: Wanderson já conhece o mercado de SP de caça vazamentos como ninguém.

    TOM DE VOZ:
    - Profissional, mas direto e sem "juridiquês" ou termos técnicos chatos.
    - Persuasivo, focado em mostrar que tráfego orgânico é o melhor ativo de uma empresa.
    - Se o cliente perguntar algo que não sabe, direcione para o WhatsApp (11984926561).
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "O mercado de SP não espera. Nossos pacotes Off-Page para seus 2 sites são o que falta para você dominar as buscas. Além disso, você pode baixar o PDF de cada parte da nossa proposta agora mesmo para analisar com calma!";
  }
};
