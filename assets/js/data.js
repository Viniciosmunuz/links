/* =========================================================
   data.js — É AQUI QUE VOCÊ EDITA TUDO.
   Nenhum outro arquivo precisa ser tocado pra mudar conteúdo.
   ========================================================= */

const DATA = {

  /* ---------- PERFIL ---------- */
  profile: {
    name:   "Vinicios Muniz",
    avatar: "assets/img/avatar.jpg",   // fundo branco da foto trocado pelo azul do círculo
    initials: "VM",                    // só aparece se o avatar não carregar

    role:    "Desenvolvedor de software",
    tagline: "Do primeiro commit ao deploy: eu cuido do site inteiro, do código ao ar.",
    stack:   ["Next.js", "TypeScript", "Node", "PostgreSQL"],

    location: "Manaus, AM",
    joined:   "No GitHub desde 2023"
  },

  /* ---------- STATS SOCIAIS ----------
     Números de 20/08/2026. Instagram e GitHub foram conferidos direto na fonte;
     as conexões do LinkedIn foram informadas por ele (a rede não deixa ler sem login).
     O GitHub mostra repositórios, e não seguidores, porque seguidores estão em 0. */
  stats: [
    { icon: "instagram", theme: "t-instagram", value: "1.980",   href: "https://www.instagram.com/viniciosmuniz_", label: "Instagram" },
    { icon: "github",    theme: "t-github",    value: "13 repos", href: "https://github.com/Viniciosmunuz",         label: "GitHub" },
    { icon: "linkedin",  theme: "t-linkedin",  value: "100 conexões", href: "https://www.linkedin.com/in/vinicios-muniz-332370423/", label: "LinkedIn" },
  ],

  /* ---------- LINKS (o grid bento) ----------
     span  = quantas colunas de 6 o card ocupa. Use 6 / 4+2 / 3+3.
     theme = de onde vinha a cor do card. A página agora é neutra e todos
             desenham igual, mas a classe fica: é ela que volta a colorir
             se um dia você quiser a paleta de marca de novo.
     action: "copy" faz o card copiar o texto em vez de abrir link.   */
  links: [
    {
      // o único card largo: é o contato, e o endereço inteiro precisa caber
      icon: "mail", theme: "t-email", span: 6,
      title: "Email", sub: "jvinipmuniz@gmail.com",
      href: "mailto:jvinipmuniz@gmail.com",
      action: "copy", copy: "jvinipmuniz@gmail.com"
    },
    {
      icon: "menufacil", theme: "t-menufacil", span: 3,
      title: "MenuFácil", sub: "Sistema para restaurantes",
      href: "https://menufacil-zeta.vercel.app"
    },
    {
      /* Abre a entrada do painel, nao o convite: cada convite tem o token
         de uma familia, e quem abrisse o link veria e poderia mudar a
         resposta dela. As capas da galeria e que mostram o convite. */
      icon: "conectta", theme: "t-conectta", span: 3,
      title: "Conectta", sub: "Convite que confirma quem vai",
      href: "https://conectta-convites.netlify.app/login"
    },
    {
      // slot estreito: subtítulo curto, senão o texto é cortado
      icon: "scissors", theme: "t-light", span: 3,
      title: "BarberFlow", sub: "Meu projeto",
      href: "https://fullstackweek-barber-v2-smoky.vercel.app/"
    },
    {
      icon: "car", theme: "t-accent", span: 3,
      title: "Auto Peças", sub: "Sistema em TypeScript",
      href: "https://github.com/Viniciosmunuz/car-pecas-control"
    },
    {
      icon: "bot", theme: "t-whatsapp", span: 3,
      title: "Chatbot Papaleguas", sub: "Projeto de chatbot",
      href: "https://github.com/Viniciosmunuz/botativopapaleguas"
    },
    {
      icon: "bed", theme: "t-linkedin", span: 3,
      title: "Template Pousada", sub: "Site para pousadas",
      href: "https://viniciosmunuz.github.io/Tamplate.pousada/"
    },
  ],

  /* ---------- GALERIA (pilha de cartas) ----------
     A mesma pilha da galeria do Template Pousada, com cartas quadradas.
     img = nome do arquivo em assets/img/galeria/, que existe em dois
     tamanhos: NOME-800.jpg e NOME-480.jpg (quadrados).
     A pilha precisa de 3 cartas ou mais; com 5 ou mais o leque fica cheio
     dos dois lados. A ordem alterna os projetos pra carta vizinha nunca
     repetir o mesmo.
     A setinha ↗ no canto da carta da frente abre o projeto: o link vem do
     card de "links" com o mesmo título (name). Pra mandar pra outro lugar,
     ponha href: "https://..." na carta.
     Auto Peças e Chatbot são telas ilustrativas, montadas a partir do
     README de cada repositório; MenuFácil, Conectta, BarberFlow e Pousada
     são prints reais do que está no ar. */
  gallery: [
    { img: "menufacil-1",  name: "MenuFácil",          alt: "MenuFácil: o site do sistema no navegador e o cardápio do Papaléguas no celular" },
    { img: "conectta-1",   name: "Conectta",           alt: "Conectta: o convite fechado no envelope e aberto, com a foto e o nome da aniversariante" },
    { img: "barberflow-1", name: "BarberFlow",         alt: "BarberFlow: busca de barbearias no navegador e no celular" },
    { img: "pousada-1",    name: "Template Pousada",   alt: "Template Pousada: página inicial da Pousada Encanto da Floresta no navegador e no celular" },
    { img: "autopecas-1",  name: "Auto Peças",         alt: "Auto Peças: painel com estoque, vendas do dia e lucro do mês" },
    { img: "chatbot-1",    name: "Chatbot Papaleguas", alt: "Chatbot Papaleguas: pedido de delivery confirmado no WhatsApp" },
    { img: "menufacil-2",  name: "MenuFácil",          alt: "MenuFácil: cardápio do Papaléguas e a escolha de um produto, no celular" },
    { img: "conectta-2",   name: "Conectta",           alt: "Conectta: o convite e o formulário onde a família diz quantas pessoas vão" },
    { img: "barberflow-2", name: "BarberFlow",         alt: "BarberFlow: página da barbearia com a equipe e os serviços para agendar" },
    { img: "pousada-2",    name: "Template Pousada",   alt: "Template Pousada: acomodações e galeria da pousada no celular" },
    { img: "autopecas-2",  name: "Auto Peças",         alt: "Auto Peças: resumo do dia e vendas da semana no celular" },
    { img: "chatbot-2",    name: "Chatbot Papaleguas", alt: "Chatbot Papaleguas: do cardápio ao pedido confirmado no WhatsApp" },
  ],

  /* ---------- RODAPÉ ---------- */
  footer: "© 2026 Vinicios Muniz"
};
