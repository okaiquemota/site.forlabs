/* ==========================================================================
   CONFIGURAÇÃO DO SITE DO FORLABS
   appUrl: endereço onde o sistema está publicado (repositório okaiquemota/app.forlabs).
   É para lá que vão os botões "Entrar".
   salesWhatsapp: número do WhatsApp de vendas ("Falar no WhatsApp").
   signup: com true, "Testar grátis" e o botão do plano levam ao cadastro do
   próprio sistema (appUrl + "cadastro"), onde o laboratório cria a conta, testa
   e paga sozinho. Com false, abrem uma conversa no WhatsApp, como antes.
   plans: um card por plano. price em reais por mês; null mostra "Sob consulta".
   yearly: preço do plano anual em reais (opcional).
   trialDays: dias de teste grátis mostrados no site (o valor que vale é o do sistema).
   ========================================================================== */
window.FORLABS_SITE = {
  appUrl: 'https://app.forlabs.com.br/',
  salesWhatsapp: '5516982157266',
  signup: true,
  trialDays: 14,
  plans: [
    { id: 'forlabs', name: 'ForLabs', tag: 'Todos os módulos', price: 199, yearly: 1990 },
  ],
};
