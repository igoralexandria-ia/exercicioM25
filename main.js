/**
 * A entrega deste exercício consiste em:

-> Cria um array de objetos, onde teremos como atributos do objeto: o nome e a nota de alunos;

-> Criar uma função que irá retornar apenas os alunos que tiveram a nota maior ou igual à 6;

-> Crie uma branch exercicio_es6 no repositório do curso, armazene o código nesta branch e nos envie o link através da plataforma. 

 */

const alunos = [
    { nome: 'Ana', nota: 8 },
    { nome: 'Bruno', nota: 5 },
    { nome: 'Carlos', nota: 7 },
    { nome: 'Diana', nota: 4 },
    { nome: 'Eduardo', nota: 9 },
    { nome: 'Fernanda', nota: 6 }
];

// function filtrarAlunos(listaAlunos) {
//     const alunosAprovados = [];
    
//     for (let i = 0; i < listaAlunos.length; i++) {
//         if (listaAlunos[i].nota >= 6) {
//             alunosAprovados.push(listaAlunos[i]);
//         }
//     }
    
//     return alunosAprovados;
// }

function filtrarAlunos(listaAlunos) {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
}

const alunosAprovados = filtrarAlunos(alunos);
console.log("Alunos com nota maior ou igual a 6:");
console.log(alunosAprovados);
