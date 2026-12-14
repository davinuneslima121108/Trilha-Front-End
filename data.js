/* ==========================================================
   data.js  |  Conteúdo das aulas (edite aqui!)
   Cada aula: ["Título", "Explicação curta", "Código de exemplo"]
   O código de exemplo é opcional. Cor da parte: campo c.
   ========================================================== */

const P = {
  html: {
    n: "HTML",
    c: "#e44d26",
    t: "A estrutura da web",
    s: "Linguagem de marcação que forma a estrutura de todo site.",
    L: [
      [
        "Novo projeto",
        "Criar a pasta e o arquivo do projeto. Introdução: o que é HTML e exemplos de tags.",
        "<h1>Olá, mundo!</h1>",
      ],
      [
        "Estrutura básica",
        "O esqueleto de toda página HTML.",
        "<html>\n <head></head>\n <body></body>\n</html>",
      ],
      [
        "Meta tags, cabeçalho e parágrafo",
        "Informações da página, títulos (h1 a h6) e textos.",
        "<h1>Título</h1>\n<p>Texto</p>",
      ],
      [
        "Formatação de texto",
        "Deixar o texto em destaque, itálico e mais.",
        "<b>negrito</b> <i>itálico</i>",
      ],
      [
        "Elementos de citação",
        "Tags para citar trechos e fontes.",
        "<blockquote>Citação</blockquote>",
      ],
      [
        "Comentários",
        "Anotações no código que o navegador ignora.",
        "<!-- meu comentário -->",
      ],
      [
        "Links",
        "Ligar uma página a outra.",
        '<a href="pagina.html">Clique</a>',
      ],
      [
        "Imagens",
        "Mostrar imagens na página.",
        '<img src="foto.jpg" alt="Foto">',
      ],
      [
        "Tabelas",
        "Organizar dados em linhas e colunas.",
        "<table><tr><td>A</td></tr></table>",
      ],
      ["Listas", "Listas ordenadas e não ordenadas.", "<ul><li>Item</li></ul>"],
      [
        "Iframes",
        "Embutir outra página dentro da sua.",
        '<iframe src="..."></iframe>',
      ],
      [
        "Formulários",
        "Campos para o usuário preencher e enviar dados.",
        '<input type="text">',
      ],
      [
        "Áudio",
        "Tocar áudio na página.",
        '<audio controls src="som.mp3"></audio>',
      ],
      [
        "Vídeo",
        "Exibir vídeos na página.",
        '<video controls src="v.mp4"></video>',
      ],
      [
        "Div e HTML semântico",
        "Agrupar conteúdo e usar tags com significado.",
        "<header></header>\n<main></main>\n<footer></footer>",
      ],
    ],
  },
  css: {
    n: "CSS",
    c: "#2965f1",
    t: "O visual do site",
    s: "Estiliza o site: cores, espaços, tamanhos e efeitos. O “casamento” perfeito com o HTML.",
    L: [
      [
        "O que é CSS e CSS Inline",
        "CSS define o estilo. Inline: direto na tag.",
        '<p style="color:red">Oi</p>',
      ],
      [
        "CSS Interno",
        "Estilos dentro da própria página.",
        "<style>\n p{color:blue}\n</style>",
      ],
      [
        "CSS Externo",
        "Estilos em um arquivo separado.",
        '<link rel="stylesheet" href="estilo.css">',
      ],
      [
        "Seletores e Classes",
        "Escolher quais elementos estilizar.",
        ".destaque{color:red}",
      ],
      ["Propriedade Color", "Cor do texto.", "p{color:green}"],
      [
        "Propriedade Background",
        "Fundo de elementos.",
        "div{background:yellow}",
      ],
      [
        "Propriedade Border",
        "Bordas ao redor do elemento.",
        "div{border:2px solid black}",
      ],
      [
        "Propriedade Margin",
        "Espaço por fora do elemento.",
        "div{margin:20px}",
      ],
      [
        "Padding e botão simples",
        "Espaço por dentro. Criando um botão.",
        "button{padding:10px 20px}",
      ],
      ["Width e Height", "Largura e altura.", "div{width:200px;height:100px}"],
      [
        "Propriedade Text",
        "Alinhamento e decoração do texto.",
        "h1{text-align:center}",
      ],
      ["Propriedade Font", "Fonte, tamanho e peso.", "p{font-size:18px}"],
      [
        "Estilização de links",
        "Estilos para cada estado do link.",
        "a:hover{color:red}",
      ],
      [
        "Propriedade Display",
        "Como o elemento se comporta no layout.",
        "span{display:block}",
      ],
      [
        "Propriedade Max-Width",
        "Largura máxima do elemento.",
        "img{max-width:100%}",
      ],
      [
        "Propriedade Position",
        "Posicionar elementos na tela.",
        "div{position:absolute}",
      ],
      [
        "Propriedade Overflow",
        "O que fazer com conteúdo que passa da caixa.",
        "div{overflow:scroll}",
      ],
      ["Propriedade Float", "Fazer elementos flutuarem.", "img{float:left}"],
      ["Propriedade Opacity", "Transparência.", "div{opacity:.5}"],
      ["Efeito Dropdown", "Menu que abre ao passar o mouse."],
      ["Especificidade CSS", "Qual regra vence quando há conflito."],
      [
        "Regra Important",
        "Forçar uma regra a valer.",
        "p{color:red !important}",
      ],
      [
        "Efeito Gradiente",
        "Fundo com mistura de cores.",
        "div{background:linear-gradient(red,blue)}",
      ],
      [
        "Text Shadow e Box Shadow",
        "Sombras no texto e nas caixas.",
        "div{box-shadow:2px 2px 8px gray}",
      ],
      ["Efeitos de texto", "Efeitos visuais para textos."],
      [
        "Media Queries",
        "Estilos diferentes conforme a tela.",
        "@media(max-width:600px){...}",
      ],
      ["Flexbox", "Organizar itens em linha ou coluna.", "div{display:flex}"],
      ["Criando site do zero", "Projeto final juntando HTML e CSS."],
    ],
  },
  js: {
    n: "JavaScript",
    c: "#d4a600",
    t: "A lógica e a interação",
    s: "Dá vida à página: reage a cliques, guarda dados e toma decisões.",
    L: [
      [
        "JS Interno e Externo",
        "Onde colocar o código JavaScript.",
        '<script src="app.js"></script>',
      ],
      ["Tipos de saída", "Formas de mostrar resultados.", "console.log('Oi')"],
      [
        "Declarações",
        "Instruções que o computador executa, uma de cada vez, na ordem em que aparecem.",
        "let a = 5; let b = a + 2;",
      ],
      ["Sintaxe", "As regras de escrita do JavaScript."],
      ["Comentários", "Anotações ignoradas na execução.", "// comentário"],
      [
        "Var, Let e Const",
        "Formas de criar variáveis.",
        "let idade = 20;\nconst nome = 'Ana';",
      ],
      ["Operadores", "Somar, comparar e combinar valores.", "5 + 3"],
      [
        "Funções",
        "Blocos de código reutilizáveis.",
        "function oi(){ alert('Oi') }",
      ],
      [
        "Objetos",
        "Agrupar dados em um só lugar.",
        "const pessoa = {nome:'Ana'}",
      ],
      ["Eventos", "Reagir a cliques e ações.", "btn.onclick = oi"],
      ["Array (matrizes)", "Listas de valores.", "const l = ['a','b']"],
      [
        "Métodos para arrays",
        "Ações prontas para trabalhar com listas.",
        "l.push('c')",
      ],
      ["If e Else", "Tomar decisões.", "if(x>5){...}else{...}"],
      ["Switch", "Escolher entre vários casos."],
      ["Laço For", "Repetir ações.", "for(let i=0;i<3;i++){...}"],
      [
        "SetTimeout e SetInterval",
        "Executar depois de um tempo ou repetidamente.",
        "setTimeout(oi, 1000)",
      ],
      ["Classes", "Modelos para criar objetos."],
      ["Manipulação de datas", "Trabalhar com datas e horas.", "new Date()"],
      ["JSON", "Formato para guardar e trocar dados."],
      [
        "Projeto Lista de tarefas",
        "Parte visual + lógica em JavaScript. Teste no laboratório abaixo!",
      ],
    ],
  },
};
