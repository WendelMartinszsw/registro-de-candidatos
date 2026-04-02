let dados = [];
//criando candidatos
function criarCandidato(candidato) {
  dados.push(candidato);
}

//listando candidatos
function listarCandidatos() {
    return dados;
}

//atualizando candidatos
function atualizarCandidato(index, candidatoAtualizado) {
    if(index >= 0 && index < dados.length) {
        dados[index] = candidatoAtualizado;
    }
}

function deletarCandidato(index) {
    if(index >= 0 && index < dados.length) {
        dados.splice(index, 1);
    }
}

criarCandidato({ id: 1, nome: "Lula", partido: "PT", numero: 13 });
criarCandidato({ id: 2, nome: "Bolsonaro", partido: "PL", numero: 22 });
criarCandidato({ id: 3, nome: "Jones Manoel", partido: "PCBR", numero: 25 });
criarCandidato({ id: 4, nome: "Pedro Borges", partido: "UNIFTC", numero: 30 });
console.log(listarCandidatos());