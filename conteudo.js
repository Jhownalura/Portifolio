const curriculo = {
    // --- NOVO CAMPO PARA O LOGO (ADICIONADO AQUI) ---
    logo_texto: "Seu Nome e Sobrenome", 

    // --- SEÇÃO DE INTRODUÇÃO ---
    nome: "Seu Nome Completo Aqui",
    foto_perfil: "img/perfil.jpg",
    cargo: "Seu Cargo ou Profissão",
    localizacao: "Sua Cidade, Estado",

    // --- SEÇÃO DE EXPERIÊNCIA ---
    resumo_experiencia: "Aqui vai um parágrafo que resume suas principais qualificações e experiências profissionais.",

    experiencias: [
        {
            ano: "2025",
            titulo: "Nome do Projeto ou Empresa",
            cargo: "Seu Cargo",
            descricao: "Descrição das suas atividades e responsabilidades neste projeto ou empresa.",
            habilidades: ["HTML", "CSS", "UI/UX"]
        },
        {
            ano: "2024",
            titulo: "Nome do Segundo Projeto ou Empresa",
            cargo: "Seu Cargo",
            descricao: "Descrição de outro projeto importante que você realizou.",
            habilidades: ["Figma", "Photoshop"]
        }
    ],

    // --- SEÇÃO DE FORMAÇÃO ---
    resumo_formacao: "Aqui vai um resumo da sua formação acadêmica e cursos complementares mais importantes.",

    formacoes: [
        {
            tipo: "Técnologo",
            curso: "Nome do Curso Superior",
            instituicao: "Nome da Instituição"
        },
        {
            tipo: "Técnico",
            curso: "Nome do Curso Técnico",
            instituicao: "Nome da Instituição"
        }
    ],
    
    cursos_extras: [
        { nome: "UI/UX Design", horas: "40h" },
        { nome: "Front-End Avançado", horas: "56h" }
    ],

    idiomas: [
        { nome: "Inglês", nivel: "Intermediário" },
        { nome: "Espanhol", nivel: "Iniciante" }
    ],

    // --- RODAPÉ E CONTATO ---
    footer_texto: "Estou disponível para novos projetos no momento. Entre em contato comigo e marcamos uma conversa",
    contato_email: "seu.email@exemplo.com",
    contato_telefone: "+55 19 99999-9999",
    contato_linkedin: "https://linkedin.com/in/seu-usuario",
    contato_github: "https://github.com/seu-usuario",
    contato_instagram: "https://instagram.com/seu-usuario",
    
    // --- NOVO CAMPO PARA O COPYRIGHT ---
    copyright_texto: "2025 Seu Nome | Todos os direitos reservados."
};