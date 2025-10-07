const caixaPrincipal   = document.querySelector(".caixa-principal");
const caixaPerguntas   = document.querySelector(".caixa-perguntas");
const caixaAlternativas= document.querySelector(".caixa-alternativas");
const caixaResultado   = document.querySelector(".caixa-resultado");
const textoResultado   = document.querySelector(".texto-resultado");

const perguntas = [
{
    enunciado: "Escolha uma equipe de F1",
    alternativas: [
        {
        texto:"Sauber",
        afirmacao:"Parabéns você acabou de chegar na Formula 1, sua nova equipe é a Sauber."
        },
        {
        texto:"Ferrari",
        afirmacao:"Parabéns sua nova equipe de Formula 1 é a Ferrari."
        }
    ]
},
{
    enunciado: "Escolha seu novo companheiro de equipe",
    alternativas: [
        {
        texto:"Lewis Hamilton.",
        afirmacao:"Seu companheiro de equipe será o grande campeão mundial, Lewis Halmilton, um piloto mais esperiente e tambem e esta disposto a ganhar o campeonato de pilotos pela sua equipe."
        },
        {
        texto:"Gabriel Bortoleto.",
        afirmacao:"Seu compamnheiro de equipe Gabriel Bortoleto é um dos mais novos no grid da Formula 1, mas já foi cam."
        }
    ]
},
{
    enunciado: "Seu piloto favorito é convidado para testar um novo simulador com realidade aumentada que treina reflexos em tempo real. Qual é sua opinião?",
    alternativas: [
        {
        texto:"Ferramentas assim podem melhorar ainda mais o desempenho na pista.",
        afirmacao:"Tornou-se fã das inovações de treinamento que unem tecnologia e habilidade."
        },
        {
        texto:"Nenhum simulador substitui a adrenalina da corrida real.",
        afirmacao:"Defende que a prática em pista continua sendo o maior diferencial de um campeão."
        }
    ]
},
{
    enunciado: "Você precisa criar uma arte que represente a Fórmula 1 de 2025 para um trabalho da escola. O que faz?",
    alternativas: [
        {
        texto:"Desenho o carro com as novas asas e detalhes de aerodinâmica em um programa de design.",
        afirmacao:"Desenvolveu um olhar artístico para o design arrojado dos carros da era híbrida."
        },
        {
        texto:"Uso um gerador de imagem por IA para criar uma cena de pit stop futurista.",
        afirmacao:"Aprendeu a combinar criatividade com tecnologia para mostrar o dinamismo da F1 moderna."
        }
    ]
},
{
    enunciado: "No projeto final de história do esporte, um colega copia trechos inteiros de entrevistas de pilotos atuais. Qual é sua atitude?",
    alternativas: [
        {
        texto:"Deixo como está, afinal todo mundo usa internet para isso.",
        afirmacao:"Depois percebeu que copiar reduz a chance de mostrar opiniões próprias sobre a temporada."
        },
        {
        texto:"Reescrevo e acrescento minhas análises sobre as corridas e pilotos de 2025.",
        afirmacao:"Mostrou que um bom trabalho exige pesquisa, mas também visão crítica sobre o campeonato."
        }
    ]
}
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta(){
    if (atual >= perguntas.length){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas){
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botao);
    }
}

function respostaSelecionada(opcao){
    historiaFinal += opcao.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado(){
    caixaPerguntas.textContent = "No final da temporada 2025...";
    textoResultado.textContent = historiaFinal.trim();
    caixaAlternativas.textContent = "";
}

mostraPergunta();