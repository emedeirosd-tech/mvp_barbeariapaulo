
const produtos = [
  {
    nome: "Corte na 0",
    preco: 25,
    imagem: "imagem/corte1.jpeg",
    descricao: "Corte com máquina na altura zero, ideal para quem procura um visual moderno, limpo e prático."
  },
  {
    nome: "Pomada Modeladora",
    preco: 30,
    imagem: "imagem/pomada.jpg",
    descricao: "Perfeita para modelar os cabelos, definir penteados e manter o estilo durante o dia."
  },
  {
    nome: "Máquina Completa",
    preco: 150,
    imagem: "imagem/maquina.jpg",
    descricao: "Equipamento para cortes e acabamentos, oferecendo praticidade e precisão."
  }
];

function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const conteudo = document.createElement("div");
  conteudo.className = "card-conteudo";

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const descricao = document.createElement("p");
  descricao.className = "descricao";
  descricao.textContent = produto.descricao;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert(
      produto.nome + "\n\n" +
      produto.descricao + "\n\n" +
      "Preço: " + preco.textContent
    );
  });

  conteudo.append(nome, descricao, preco, botao);
  card.append(imagem, conteudo);

  return card;
}

function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");
  lista.innerHTML = "";

  produtos.forEach(function(produto) {
    lista.appendChild(criarCard(produto));
  });
}

mostrarProdutos();
