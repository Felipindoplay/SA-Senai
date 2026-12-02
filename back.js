//Variaveis
const dataAtual = new Date().toLocaleDateString('pt-BR'); //pega dia de hoje
let DADOS_INICIAIS = { // cria banco de dados inicial
alunos: [
    { cpf: '19283746501', nome: 'João Pereira', ficha: 0, dataRetirada: 0},
    { cpf: '98765432109', nome: 'Maria Schmitt', ficha: 0, dataRetirada: 0},
    { cpf: '12345678912', nome: 'Pedro Souza', ficha: 0, dataRetirada: 0},
    { cpf: '55566677788', nome: 'Ana Clara', ficha: 0, dataRetirada: 0},
    { cpf: '99988877766', nome: 'Lucas Martins', ficha: 0, dataRetirada: 0},
    { cpf: '11122233344', nome: 'Juliana Costa', ficha: 0, dataRetirada: 0},
    { cpf: '44455566677', nome: 'Carlos Eduardo', ficha: 0, dataRetirada: 0},
    { cpf: '88899900011', nome: 'Fernanda Lima', ficha: 0, dataRetirada: 0},
    { cpf: '22233344455', nome: 'Roberto Alves', ficha: 0, dataRetirada: 0},
    { cpf: '66677788899', nome: 'Camila Rocha', ficha: 0, dataRetirada: 0}
  ],
FichaDada: "string" //valor para verificações
};
let banco = lerBanco() //cria/define banco
let Alunos = banco.alunos //variavel alunos
let dataFichaDefinida = banco.fichaDada // variavel da data da ficha definida
let dataRetirada = Alunos
function darFichas(){ //Função dar Ficha
  if(dataFichaDefinida == dataAtual){return (Mensagem("Tentativa de Definição Dupla!", "erro"))}//verificação
  for(let index = 0; index < Alunos.length; index++){
    Alunos[index].ficha = 1 };
    dataFichaDefinida = dataAtual
    gravarBanco(banco)
    Mensagem("Fichas definidas com sucesso", "sucesso"); };
//função Retirar
function Retirar(){
  event.preventDefault()//interrompe recarregamento
  let Input = document.getElementById('cpfPlaced').value // pega input do usuario
  for(let index = 0; index < Alunos.length; index++){
    cpf = Alunos[index].cpf
    if(Input == cpf){
      if(Alunos[index].ficha == 1){
        if(dataRetirada == dataAtual){return (Mensagem("Tentativa de Retirada dupla!", "erro"))}//verificação
        Alunos[index].ficha = 0;
        dataRetirada[index].dataRetirada = dataAtual;
        gravarBanco(banco)
        return(Mensagem("Ficha Retirada com sucesso", "sucesso"));}
      return(Mensagem("Aluno sem Ficha", "erro"))
    }
  }
  return(Mensagem("Cpf Inválido", "erro"))
};
// Funções
function lerBanco() {
  if (localStorage.getItem('banco') === null){gravarBanco(DADOS_INICIAIS);}
  return JSON.parse(localStorage.getItem('banco'));}

function gravarBanco(banco) {localStorage.setItem('banco', JSON.stringify(banco));}

function resetBanco() {localStorage.setItem('banco', JSON.stringify(DADOS_INICIAIS));}

function Mensagem(texto, tipo) {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}