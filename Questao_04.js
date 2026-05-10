class Aluno {
    constructor(primeiroNome, segundoNome, primeiraNota, segundaNota) {
        this.primeiroNome = primeiroNome;
        this.segundoNome = segundoNome;
        this.primeiraNota = primeiraNota;
        this.segundaNota = segundaNota;
    }

    MostrarNome() {
        return this.primeiroNome + " " + this.segundoNome;
    }

    MostrarMedia() {
        let media = (this.primeiraNota * 0.6) + (this.segundaNota * 0.4);
        return media;
    }

    MostrarSituacao() {
        if (this.MostrarMedia() >= 6) {
            return "Aprovado";
        } else {
            return "Reprovado";
        }
    }
}

let alunos = [ 
    new Aluno("Beatriz", "Gomes", 7.0, 8.0),
    new Aluno("Norton", "Rodrigues", 7.0, 6.0),
    new Aluno("Sofia", "Oliveira", 3.0, 10.0),
    new Aluno("Yasmim", "Rodrigues", 5.0, 3.0)
];

function mostrarAluno() {

    let container = document.getElementById("resultado");

    for (let i = 0; i < alunos.length; i++) {
        let aluno = alunos[i];
        container.innerHTML += `<p>Nome: ${aluno.MostrarNome()} | Média: ${aluno.MostrarMedia().toFixed(2)} | Situação: ${aluno.MostrarSituacao()}</p>`;
    }
}

mostrarAluno();
