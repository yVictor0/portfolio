// ✏️ EDITE AQUI: todo o conteúdo do portfólio vem deste arquivo.

export const profile = {
  name: 'Yan Victor',
  githubUser: 'yVictor0',
  roles: ['Desenvolvedor Full-Stack', 'Back-end com Java e Node.js', 'Front-end com React', 'Entusiasta de IoT com ESP32'],
  tagline:
    'Construo APIs, interfaces e até hardware conectado. Foco em código limpo, lógica e evolução diária.',
  location: 'Natal, RN · Brasil',
  status: 'Aberto a oportunidades e projetos',
  // WhatsApp: código do país + DDD + número, só dígitos. Ex.: '5584999999999'
  whatsapp: '',
  whatsappMessage: 'Olá Yan! Vi seu portfólio e gostaria de conversar.',
  email: '', // opcional
  about: [
    'Sou desenvolvedor em constante aprendizado, de Natal/RN. Gosto de entender o problema inteiro: do banco de dados e da API até a tela que a pessoa usa.',
    'No back-end trabalho com Java (Spring Boot), Node.js (Express, PostgreSQL, Prisma) e Python (Flask). No front-end, com React e Vite. Também uno software e hardware, como no projeto de ignição remota de PC com ESP32.',
    'Publico meus projetos no GitHub e coloco no ar na Vercel, porque aprendo mais quando o código roda de verdade.',
  ],
  stats: [
    { value: 13, label: 'Repositórios no GitHub' },
    { value: 4, label: 'Linguagens' },
    { value: 4, label: 'Apps no ar' },
    { value: 6, label: 'Projetos em destaque' },
  ],
};

const waLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/yVictor0' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/yan-victor-b19904333' },
  { id: 'whatsapp', label: 'WhatsApp', url: waLink },
  // { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/seu-usuario' },
];

export const highlights = [
  {
    icon: 'server',
    title: 'APIs e back-end',
    text: 'APIs REST com autenticação, banco relacional, documentação e testes, em Java, Node.js e Python.',
  },
  {
    icon: 'layout',
    title: 'Interfaces web',
    text: 'Front-ends responsivos em React e Vite, consumindo APIs, com rotas protegidas e leitura de QR Code pela câmera.',
  },
  {
    icon: 'chip',
    title: 'IoT e hardware',
    text: 'Firmware em C++ para ESP32 integrado a uma interface web: ligar o PC de qualquer lugar com Wake-on-LAN.',
  },
  {
    icon: 'cloud',
    title: 'Deploy e Git',
    text: 'Projetos publicados na Vercel (front-end e API serverless) e versionados com Git e GitHub.',
  },
];

export const skillGroups = [
  { title: 'Back-end', items: ['Java', 'Spring Boot', 'Node.js', 'Express', 'Python', 'Flask', 'REST', 'JWT'] },
  { title: 'Front-end', items: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS', 'Axios'] },
  { title: 'Dados', items: ['PostgreSQL', 'Prisma', 'SQL'] },
  { title: 'IoT', items: ['ESP32', 'C++', 'Wake-on-LAN'] },
  { title: 'Ferramentas', items: ['Git', 'GitHub', 'Vercel', 'Swagger / OpenAPI', 'Nodemon'] },
];

// category: 'backend' | 'frontend' | 'iot' | 'fullstack'
export const projects = [
  {
    id: 'ignicao-remota',
    featured: true,
    title: 'Ignição Remota',
    kind: 'IoT · Full-Stack',
    categories: ['iot', 'fullstack', 'frontend'],
    summary: 'Ligue o seu PC de qualquer lugar, pelo navegador, usando um ESP32.',
    problem:
      'Ligar o computador de casa à distância, sem deixar nada ligado o tempo todo e sem depender de ninguém.',
    solution:
      'Uma interface em React envia o comando para uma API serverless na Vercel. O ESP32, na mesma rede do PC, recebe o comando e dispara o pacote mágico de Wake-on-LAN.',
    highlights: [
      'Interface web em React publicada na Vercel',
      'API serverless hospedada na Vercel',
      'Firmware em C++ para ESP32 em repositório próprio',
      'Integração entre software web e hardware real',
    ],
    tags: ['React', 'Vercel', 'ESP32', 'C++', 'Wake-on-LAN'],
    links: [
      { label: 'Interface + API', url: 'https://github.com/yVictor0/ignicao-remota', type: 'github' },
      { label: 'Firmware ESP32', url: 'https://github.com/yVictor0/ignicao-remota-firmware', type: 'github' },
    ],
    flow: ['Você · React', 'API · Vercel', 'ESP32 · C++', 'Seu PC · WoL'],
  },
  {
    id: 'senaigo',
    featured: true,
    title: 'SENAIgo · Gamificação',
    kind: 'Front-end · Projeto em equipe',
    categories: ['frontend', 'fullstack'],
    summary: 'Sistema de gamificação para alunos: escaneie QR Codes, ganhe pontos e troque na loja.',
    problem: 'Engajar os alunos e registrar visitas a salas e áreas de forma divertida e automática.',
    solution:
      'Os alunos escaneiam QR Codes espalhados pelos ambientes, acumulam pontos e trocam por produtos em uma loja. Administradores gerenciam os produtos. O front-end conversa com uma API Express com JWT.',
    highlights: [
      'Leitura de QR Code pela câmera do celular (jsQR + getUserMedia)',
      'Login, controle de progresso e rotas por contexto (auth e progresso)',
      'Loja de pontos com painel de gerenciamento para admins',
      'Consumo de API com Axios, deploy na Vercel',
    ],
    tags: ['React', 'Vite', 'QR Code', 'JWT', 'Axios', 'Vercel'],
    links: [
      { label: 'Código', url: 'https://github.com/Gilberto333/SENAIgo_FRONTEND', type: 'github' },
      { label: 'Demo', url: 'https://gameficacao-senaigo.vercel.app/', type: 'demo' },
    ],
  },
  {
    id: 'econo-mia',
    featured: true,
    title: 'EcoNoMia · Back-end',
    kind: 'Back-end · Finanças pessoais',
    categories: ['backend'],
    summary: 'API REST para controlar finanças pessoais, com cadastro de usuários e despesas.',
    problem: 'Dar a base de dados e as regras para um app de controle de gastos pessoais.',
    solution:
      'API em Node.js e Express com PostgreSQL, organizada por módulos (usuários e despesas), com middleware de autenticação, tratamento padronizado de erros e documentação interativa.',
    highlights: [
      'Arquitetura modular por domínio: rotas, controllers e models',
      'PostgreSQL com schema em Prisma e consultas parametrizadas',
      'Middleware de autenticação protegendo as rotas',
      'Documentação OpenAPI / Swagger e pasta de testes',
      'Mais de 40 commits e deploy na Vercel',
    ],
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Swagger', 'Vercel'],
    links: [
      { label: 'Código', url: 'https://github.com/yVictor0/EcoNoMia-backend', type: 'github' },
      { label: 'API no ar', url: 'https://eco-no-mia-backend.vercel.app', type: 'demo' },
    ],
  },
  {
    id: 'screenmatch',
    title: 'ScreenMatch · Spring Boot',
    kind: 'Back-end · Java',
    categories: ['backend'],
    summary: 'API REST em Java para gerenciar e consultar séries, integrada ao OMDb e à OpenAI.',
    tags: ['Java', 'Spring Boot', 'REST', 'OMDb', 'OpenAI'],
    links: [{ label: 'Código', url: 'https://github.com/yVictor0/SCREENMATCH_SPRINGBOOT', type: 'github' }],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow · Front-end',
    kind: 'Front-end · React',
    categories: ['frontend'],
    summary: 'Interface responsiva de um gerenciador de tarefas, feita com React e Vite.',
    tags: ['React', 'Vite', 'JavaScript'],
    links: [
      { label: 'Código', url: 'https://github.com/yVictor0/TaskFlow-FrontEnd', type: 'github' },
      { label: 'Demo', url: 'https://taskflow-frontend-azure-xi.vercel.app/login', type: 'demo' },
    ],
  },
  {
    id: 'flask-api',
    title: 'API RESTful com Python',
    kind: 'Back-end · Python',
    categories: ['backend'],
    summary: 'API em Flask com cadastro de usuários, login e gerenciamento de tarefas, com estrutura organizada.',
    tags: ['Python', 'Flask', 'REST', 'Autenticação'],
    links: [{ label: 'Código', url: 'https://github.com/yVictor0/API-RESTful-Com-Python-', type: 'github' }],
  },
];

export const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'backend', label: 'Back-end' },
  { id: 'frontend', label: 'Front-end' },
  { id: 'iot', label: 'IoT' },
];

// Baseado no GitHub. Edite com suas experiências, cursos e datas do LinkedIn.
export const career = [
  {
    period: 'Atualmente',
    title: 'Desenvolvedor Full-Stack em formação',
    place: 'Natal, RN',
    description:
      'Construo projetos completos, do banco de dados à interface, e publico no GitHub. Foco em código limpo, boas práticas e entrega no ar.',
  },
  {
    period: 'Projetos em equipe',
    title: 'SENAIgo · gamificação para alunos',
    place: 'React · QR Code · JWT',
    description: 'Front-end de um sistema de pontos e loja, com leitura de QR Code, login e painel de administração.',
  },
  {
    period: 'Back-end',
    title: 'APIs REST com Node.js, Java e Python',
    place: 'Express · Spring Boot · Flask',
    description:
      'EcoNoMia (PostgreSQL, Prisma, Swagger), ScreenMatch (OMDb e OpenAI) e uma API Flask com autenticação.',
  },
  {
    period: 'IoT',
    title: 'Ignição remota com ESP32',
    place: 'React · Vercel · C++',
    description: 'Do firmware à interface web: um sistema que liga o PC de longe via Wake-on-LAN.',
  },
];
