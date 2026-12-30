# Portfólio — Michel Júnior

Meu portfólio de Desenvolvedor Full Stack: quem eu sou, o que já construí, onde trabalhei e onde estudei. Feito do zero em HTML, CSS e JavaScript puro, sem framework e sem build.

**Site no ar:** [michasbaiano.github.io/Meu-Portfolio](https://michasbaiano.github.io/Meu-Portfolio/)

---

## O que tem no site

| Seção | O que mostra |
| --- | --- |
| **Início** | Fundo animado que reage ao mouse (rede de pontos, globo de partículas, meteoros e explosão ao clicar), nome com letras animadas, cargo sendo digitado e uma janela de código com abas em Python, Java, JavaScript e C#. |
| **Sobre** | Texto em primeira pessoa, números rápidos e uma foto interativa: ela vira partículas que fogem do mouse e explodem com um clique. |
| **Projetos** | Destaque para o sistema da **Eureka** (com prints reais) e para o meu **TCC** de machine learning, seguidos de um carrossel com Brilho Perdido, Capelão.Bet, FazFrete e Urna Eletrônica, cada um com página própria. |
| **Experiência** | Linha do tempo com logo da empresa, tipo de contrato, tópicos e tecnologias. |
| **Formação** | Linha do tempo no IFPI: Técnico em Informática (com diploma) e Análise e Desenvolvimento de Sistemas (com o TCC). |
| **Serviços** | O que eu ofereço: sites, sistemas web, automação, suporte técnico, jogos em Unity e protótipos de apps. |
| **Contato** | E-mail, WhatsApp, LinkedIn, GitHub e currículo em português, inglês e espanhol. |

## Destaques

- **Três idiomas (PT, EN, ES):** troca a qualquer momento pelo seletor no topo. A escolha fica salva no navegador e o botão "Baixar CV" acompanha o idioma.
- **Tema escuro e claro**, com a escolha salva.
- **Paleta em azul marinho** sobre preto bem escuro, com o cabeçalho transparente no início e sólido ao rolar.
- **Animações leves fora do início:** elementos aparecem ao rolar e as seções têm um brilho suave.
- **Acessibilidade:** respeita a opção "reduzir movimento" do sistema, pausa as animações quando saem da tela e usa textos alternativos nas imagens.
- **Responsivo:** pensado para celular, tablet e computador.

## Projeto em destaque: Eureka

Site e sistema de gestão escolar que criei sozinho para a **Eureka – Reforço Escolar** (Pedro II, PI), em uso todos os dias: site público, Área do Aluno com videoaulas e materiais, painéis da equipe, matrículas, caixa, mensalidades e relatórios em PDF.

Node.js · Express · EJS · PostgreSQL · Sequelize · Tailwind CSS · JWT · Docker · Nginx

[Ver o site da Eureka](https://eurekapedroii.com.br)

## TCC: risco de brucelose bovina com machine learning

Trabalho de conclusão do curso de Análise e Desenvolvimento de Sistemas (IFPI, 2026), **aprovado com nota 9,8**. Cruza dados públicos do MAPA, IBGE e INMET (19.736 registros, de 2014 a 2024) para prever o risco de surto nos municípios do Nordeste. O melhor modelo foi o Random Forest, com AUC de 0,987.

Python · scikit-learn · pandas · NumPy · imbalanced-learn (SMOTE) · Google Colab

[Ler o TCC (PDF)](assets/TCC/TCC%20-%20Michel%20Junior.pdf)

## Outros projetos

1. **Brilho Perdido:** RPG 2D em Unity e C#, 🥈 2º lugar no OPALATECH IV (2024). [Repositório](https://github.com/MichasBaiano/Brilho-Perdido)
2. **Capelão.Bet:** sistema web em Python (Flask), arquitetura MVC e SQLite. [Repositório](https://github.com/sidnasc/capelao.bet)
3. **FazFrete:** app mobile de fretes, prototipado no Figma, com React Native e Node.js planejados. [Protótipo](https://www.figma.com/design/mQmTYBik0wRikSh3n9FpvB/fretesP2?node-id=0-1&t=G4DmDjF3KcYyHNBB-1)
4. **Urna Eletrônica:** simulação da urna brasileira em Java com POO e Java Swing. [Repositório](https://github.com/RecantoDoJohn/ProjetoUrnaEletronica)

## Tecnologias deste site

- **HTML5** semântico, com meta tags para prévia em redes sociais.
- **CSS3** com variáveis para tema e cores, Grid, Flexbox e animações.
- **JavaScript puro:** canvas do início e da foto, carrossel, linha do tempo, idiomas e envio de mensagem pelo WhatsApp.
- **Bibliotecas por CDN:** Font Awesome, Devicon, Google Fonts (Inter e JetBrains Mono). As páginas de projeto usam jQuery e Owl Carousel.

## Estrutura

```
├── index.html               página inicial
├── style.css                estilos da página inicial e do tema
├── projeto-template.css     estilos das páginas de projeto
├── projetos/                uma página para cada projeto
├── scripts/
│   ├── home.js              animações, carrossel, tema e contato
│   ├── main.js              galeria das páginas de projeto
│   ├── idioma.js            troca de idioma
│   └── idiomas/             traduções em inglês e espanhol, uma por página
└── assets/
    ├── Curriculo/           currículos em PT, EN e ES
    ├── Diplomas/            diploma do técnico
    ├── TCC/                 TCC em PDF
    └── img/                 foto, logos, ícones e prints
```

### Como funcionam os idiomas

O português fica escrito direto no HTML. Cada texto traduzível tem um atributo `data-i18n="chave"` (ou `data-i18n-attr` para `alt`, `aria-label` e `placeholder`), e as versões em inglês e espanhol ficam em `scripts/idiomas/<página>.js`. Ao mudar um texto do site, atualize também a chave correspondente nesses arquivos.

## Como rodar no computador

Não precisa instalar nada.

```bash
git clone https://github.com/MichasBaiano/Meu-Portfolio.git
cd Meu-Portfolio
```

Depois abra o `index.html` no navegador. Se preferir um servidor local (por exemplo, com a extensão Live Server do VS Code), também funciona.

## Autor

**Michel Júnior** (Michel Ferreira da Silva Júnior), Pedro II – PI

- LinkedIn: [linkedin.com/in/devmichelferreira](https://www.linkedin.com/in/devmichelferreira)
- GitHub: [github.com/MichasBaiano](https://github.com/MichasBaiano)
- E-mail: programamichel@gmail.com
