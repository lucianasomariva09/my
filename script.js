const caixaPrincipal   = document.querySelector(".caixa-principal");
const caixaPerguntas   = document.querySelector(".caixa-perguntas");
const caixaAlternativas= document.querySelector(".caixa-alternativas");
const caixaResultado   = document.querySelector(".caixa-resultado");
const textoResultado   = document.querySelector(".texto-resultado");

const perguntas = [
{
    enunciado: "Escolha uma equipe para competir na temporada 2025:",
    alternativas: [
        {
        texto:"Ferrari 🟥",
        afirmacao:"Você assinou com a Ferrari e logo sentiu o peso da camisa vermelha. A pressão da torcida italiana é enorme, mas o som do motor e o clima de Maranello fazem cada treino valer a pena."
        },
        {
        texto:"Sauber 🟩",
        afirmacao:"A Sauber te recebeu de braços abertos. Mesmo com recursos mais limitados, a equipe aposta na sua garra e talento para surpreender os gigantes da categoria."
        }
    ]
},
{
    enunciado: "Agora escolha seu companheiro de equipe:",
    alternativas: [
        {
        texto:"Lewis Hamilton 🏆",
        afirmacao:"Dividir a garagem com Hamilton foi um desafio e tanto. Você aprendeu com sua calma nas entrevistas e precisão nas voltas rápidas — um verdadeiro mestre dentro e fora da pista."
        },
        {
        texto:"Gabriel Borboleta 🇧🇷",
        afirmacao:"Com o novato Gabriel Borboleta ao seu lado, o clima no box ficou leve e cheio de risadas, mas a disputa interna pelo melhor tempo nos treinos começou a esquentar."
        }
    ]
},
{
    enunciado: "Escolha o circuito da sua estreia na Fórmula 1:",
    alternativas: [
        {
        texto:"Monza – Itália 🇮🇹",
        afirmacao:"Sua estreia em Monza foi inesquecível. O público vibrou a cada ultrapassagem, e o som dos motores ecoando nos retões fez você se sentir parte da história da Fórmula 1."
        },
        {
        texto:"Interlagos – Brasil 🇧🇷",
        afirmacao:"Nada se compara à emoção de estrear em Interlagos. A torcida gritando seu nome no S do Senna te deu forças para acelerar como nunca e cruzar a linha de chegada com orgulho."
        }
    ]
},
{
    enunciado: "Escolha uma estratégia para a corrida:",
    alternativas: [
        {
        texto:"Agressiva – duas paradas e ritmo máximo.",
        afirmacao:"Você partiu para o tudo ou nada. Com pneus novos e coragem, fez ultrapassagens no limite e terminou entre os primeiros, arrancando aplausos até do box adversário."
        },
        {
        texto:"Conservadora – foco em poupar pneus e combustível.",
        afirmacao:"Optou por uma estratégia segura. Mesmo sem tantas ultrapassagens, garantiu pontos preciosos para o campeonato com uma corrida inteligente e consistente."
        }
    ]
},
{
    enunciado: "O safety car acaba de sair! Você precisa decidir:",
    alternativas: [
        {
        texto:"Atacar logo na relargada! 💥",
        afirmacao:"Com o motor no máximo e pneus aquecidos, você mergulhou por dentro na curva 1 e ganhou duas posições de uma vez. O público foi à loucura!"
        },
        {
        texto:"Esperar o momento certo e manter o controle. ⚙️",
        afirmacao:"Manteve a calma e soube a hora certa de atacar. Evitou um toque arriscado e garantiu um bom resultado com frieza e precisão de veterano."
        }
    ]
},
{
    enunciado: "O tempo mudou no meio da corrida. O que fazer?",
    alternativas: [
        {
        texto:"Colocar pneus intermediários imediatamente 🌧️",
        afirmacao:"Você reagiu rápido à chuva e entrou nos boxes no momento perfeito. Enquanto outros rodavam, você subia posições e mostrou leitura de corrida impressionante."
        },
        {
        texto:"Continuar com pneus secos e arriscar ⏱️",
        afirmacao:"Apostou na sorte e manteve o carro na pista quando quase ninguém conseguiu. Foi uma exibição de controle e coragem que impressionou até os engenheiros."
        }
    ]
},
{
    enunciado: "Você está em uma disputa intensa por posição. Quem é seu maior rival?",
    alternativas: [
        {
        texto:"Max Verstappen 🟦",
        afirmacao:"Verstappen não facilitou, e vocês protagonizaram uma das disputas mais duras da temporada. O toque roda-a-roda foi investigado, mas o respeito entre pilotos prevaleceu."
        },
        {
        texto:"Lando Norris 🟧",
        afirmacao:"Você e Norris criaram uma rivalidade divertida, cheia de ultrapassagens limpas e provocações nas redes sociais. A imprensa adorou essa nova dupla de destaque."
        }
    ]
},
{
    enunciado: "O chefe da equipe pede para você seguir ordens de equipe. O que faz?",
    alternativas: [
        {
        texto:"Segue as ordens e pensa no campeonato 🧠",
        afirmacao:"Mesmo com vontade de ultrapassar, respeitou a estratégia da equipe. A decisão ajudou a consolidar pontos importantes e mostrou que você sabe jogar pelo grupo."
        },
        {
        texto:"Ignora as ordens e ultrapassa mesmo assim 🔥",
        afirmacao:"Você não segurou o instinto e passou seu companheiro na pista. O rádio pegou fogo, mas a torcida te ovacionou pela ousadia."
        }
    ]
},
{
    enunciado: "Após a corrida, você é chamado para a coletiva de imprensa. Como reage?",
    alternativas: [
        {
        texto:"Mantém a calma e elogia a equipe 🎤",
        afirmacao:"Sua postura profissional chamou atenção da mídia. Você ganhou o respeito dos jornalistas e consolidou sua imagem como um piloto equilibrado e carismático."
        },
        {
        texto:"Fala o que pensa e gera polêmica 😎",
        afirmacao:"Você não escondeu a insatisfação e falou abertamente sobre a equipe. As manchetes explodiram, mas os fãs adoraram sua sinceridade."
        }
    ]
},
{
    enunciado: "Última volta do campeonato! Você está em segundo lugar. O que faz?",
    alternativas: [
        {
        texto:"Ataca o líder e tenta a vitória 🏆",
        afirmacao:"Na última curva, mergulhou por dentro e fez a ultrapassagem da temporada. Campeão mundial de 2025! Sua ousadia entrou para a história da Fórmula 1."
        },
        {
        texto:"Mantém a posição e garante o vice 🥈",
        afirmacao:"Você segurou o carro até o fim e garantiu o vice-campeonato com consistência. Sua temporada foi elogiada por todos os analistas do paddock."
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
        botao.addEventListener("click",() => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botao);
    }
}

function respostaSelecionada(opcaoSelecionada){
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado(){
    caixaPerguntas.textContent = "🏁 Sua temporada 2025 na Fórmula 1 terminou assim:";
    textoResultado.textContent = historiaFinal.trim();
    caixaAlternativas.textContent = "";
}

mostraPergunta();
