# Trilha Web: HTML, CSS e JavaScript

## O que é
Uma landing page educacional e interativa para quem quer aprender a base da programação web do zero. Ela funciona como uma pequena plataforma de cursos: o aluno estuda aula por aula, acompanha o progresso e pratica na hora. O visual é inspirado em editores de código, com tema escuro e tema claro.

## O que ela quer passar e ensinar
A ideia é mostrar que um site é feito de três partes que trabalham juntas:

- **HTML (15 aulas):** a estrutura da página. Tags, textos, links, imagens, tabelas, listas, formulários, áudio, vídeo e HTML semântico.
- **CSS (28 aulas):** o visual. Cores, bordas, espaçamentos, fontes, posicionamento, sombras, gradientes, media queries (telas diferentes) e Flexbox.
- **JavaScript (20 aulas):** a lógica e a interação. Variáveis, funções, eventos, arrays, decisões (if/switch), laços, datas, JSON e um projeto de lista de tarefas.

Cada aula é curta e direta, com uma explicação resumida e um exemplo de código. Cada parte tem a sua cor: laranja no HTML, azul no CSS e amarelo no JavaScript.

## Como funciona
- **Tela inicial:** menu fixo, título animado e um mapa da trilha com as três partes, o progresso de cada uma e a lista de temas que ela ensina.
- **Trilha em ordem:** o aluno começa pelo HTML. O CSS só abre quando o HTML for concluído, e o JavaScript só abre depois do CSS.
- **Aula por aula:** dentro de cada parte não dá para pular. É preciso concluir a aula 1 para liberar a 2, e assim por diante. As setas do teclado também trocam de aula.
- **Para entender antes de começar:** uma simulação mostra como a aula concluída libera a próxima, e uma demonstração em camadas mostra o que HTML, CSS e JavaScript fazem quando ligados um a um.
- **Laboratórios:** cada parte tem um espaço para testar (tags no HTML, caixa com controles no CSS e lista de tarefas no JavaScript).
- **Bruto e Pixel:** dois bonecos em 3D de verdade, com cara de miniatura impressa em impressora 3D (dá até para ver as linhas de camada do plástico). O Bruto é um pitbull e o Pixel é um robozinho. A cabeça e os olhos deles seguem o mouse ou o dedo, dá para girar arrastando, e ao tocar o Bruto late e o Pixel comemora. Eles ficam na tela inicial e nas aulas, só para dar vida ao site.
- **Progresso salvo:** o avanço fica guardado no navegador. Há um botão para reiniciar no fim da tela inicial.
- **Tema claro e escuro:** o botão fica no canto de todas as telas, e a escolha fica salva.
- **Para todas as telas:** celular, tablet, notebook e monitor grande, com textos legíveis nos dois temas.

## Arquivos (todos na mesma pasta)
- `index.html`: página principal.
- `style.css`: o visual (CSS externo).
- `data.js`: o conteúdo das aulas, onde você troca os textos (JavaScript externo).
- `app.js`: a lógica da página (JavaScript externo).
- `index-interno.html`: a mesma página com CSS e JavaScript dentro do próprio arquivo.

Para abrir: deixe todos na mesma pasta e dê duplo clique em `index.html`. No Visual Studio Code, use File > Open Folder.
