//1

const nomes = ["Ana", "Carlos", "Bruna", "Diego"];

nomes.forEach(nome => {
    console.log(`Nome: ${nome}`)
});

console.log("");

//2

const numeros = [2, 4, 6, 8];

numeros.forEach(numero => {
    console.log(numero * 2)
})

console.log("");

//3
const num = [1, 2, 3, 4, 5];

const quadrados = num.map(numero => numero ** 2);
console.log(quadrados)

console.log("");


//4

const alunos = ["João", "Maria", "Pedro"];

const alunosFormatados = alunos.map(nome => ({
    nome: nome,
    ativo: true
}));

console.log(alunosFormatados);

console.log("");

//5

 const number = [10, 15, 20, 25, 30];

 const maiorQue20 = number.filter(numero => numero > 20);
 console.log(maiorQue20)

console.log("");

//6

const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: true },
  { id: 2, titulo: "Praticar React", concluida: false },
  { id: 3, titulo: "Fazer exercícios", concluida: true },
];

const tarefasConcluidas = tarefas.filter((tarefa) => tarefa.concluida);
console.log(tarefasConcluidas);

console.log("");

//7

const valores = [10, 20, 30, 40];

const total = valores.reduce((acumulador, valor) => acumulador + valor, 0);
console.log(total);


console.log("");

//8

const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const contagem = frutas.reduce((acumulador, fruta) => {
  acumulador[fruta] = (acumulador[fruta] || 0) + 1;
  return acumulador;
}, {});

console.log(contagem);

console.log("");

//9

const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 },
];

const produtosCaros = produtos
  .filter((produto) => produto.preco > 100)
  .map((produto) => produto.nome);

console.log(produtosCaros);

console.log("");

//10

/*
  a) .map()    -> Renderizar listas (transforma itens em elementos JSX/novos formatos).
  b) .reduce() -> Somar totais (transforma o array inteiro em um único valor final).
  c) .filter() -> Filtrar itens (cria um novo array apenas com quem atende à condição).
  d) .forEach()-> Executar ações (apenas percorre o array para efeitos colaterais/logs).
 */