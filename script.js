// Variáveis de Configuração e Estado Inicial

// Objeto para armazenar e rastrear o placar do jogo.
let placar = { 
    usuario: 0, 
    computador: 0 
};

// Array com as opções válidas do jogo. Usado para a escolha aleatória do computador.
const escolhas = ['pedra', 'papel', 'tesoura'];

// Objeto para mapear as opções aos seus respectivos ícones.
const icones = {
    pedra: '✊',
    papel: '🖐️',
    tesoura: '✌️',
};


// Mapeamento de Elementos do DOM

// 'Pega' os elementos do HTML para que o JavaScript possa manipulá-los (mudar texto, placar, etc.).
const elementos = {
    // Placar
    scoreUsuario: document.getElementById('score-usuario'),
    scoreComputador: document.getElementById('score-computador'),

    // Mensagens de Resultado
    resultadoMensagem: document.getElementById('resultado-mensagem'),

    // Ícones que mostram as escolhas
    suaEscolhaIcon: document.getElementById('sua-escolha-icon'),
    compEscolhaIcon: document.getElementById('comp-escolha-icon'),

    // Os botões de escolha (Pedra, Papel, Tesoura)
    opcoesDivs: document.querySelectorAll('#opcoes > div'), 
};


// Funções de Interação e Lógica do Jogo

/*
 * FUNÇÃO PRINCIPAL: Executada pelo EVENTO HTML5 (onclick) nos botões.
 * @param {string} escolhaUsuario - A opção que o usuário escolheu (pedra, papel, ou tesoura).
 */
function jogar(escolhaUsuario) {
    
    // Trava os botões para evitar que o usuário clique novamente enquanto a animação e o resultado estão sendo exibidos.
    desativarOpcoes(true); 
    
    // Geração da escolha aleatória do computador.
    const escolhaComputador = fazerEscolhaComputador();

    // Atualiza o display visual, mostrando os ícones e a animação CSS (classe 'selected-choice').
    exibirEscolhas(escolhaUsuario, escolhaComputador);

    // Determina se houve vitória, derrota ou empate.
    const resultado = determinarVencedor(escolhaUsuario, escolhaComputador);
    
    // Atualiza os números no placar e a mensagem de texto no centro da tela.
    atualizarPlacar(resultado);

    // Usa setTimeout para reativar os botões após 1 segundo,
    // permitindo que o usuário veja o destaque visual da rodada.
    setTimeout(() => {
        desativarOpcoes(false);
    }, 1000);
}


/*
 * Lógica para Escolha do Computador.
 * @returns {string} - Uma das opções no array 'escolhas'.
 */
function fazerEscolhaComputador() {
    // Gera um número aleatório entre 0 e 2.
    const indiceAleatorio = Math.floor(Math.random() * escolhas.length);
    // Retorna o item do array correspondente ao índice.
    return escolhas[indiceAleatorio];
}

/*
 * Lógica do Jogo (Regras).
 * @param {string} user - Escolha do usuário.
 * @param {string} comp - Escolha do computador.
 * @returns {string} - 'vitoria', 'derrota' ou 'empate'.
 */
function determinarVencedor(user, comp) {
    // Caso 1: Empate.
    if (user === comp) {
        return 'empate';
    }

    // Caso 2: Vitória do Usuário (Regras do Jokenpô).
    if (
        (user === 'pedra' && comp === 'tesoura') || // Pedra quebra Tesoura
        (user === 'papel' && comp === 'pedra') ||    // Papel embrulha Pedra
        (user === 'tesoura' && comp === 'papel')   // Tesoura corta Papel
    ) {
        return 'vitoria';
    } else {
        // Se não é empate nem vitória do usuário, só pode ser derrota.
        return 'derrota';
    }
}

/*
 *  Atualiza o Placar e a Mensagem de Resultado no DOM.
 * Aplica as classes CSS de cor de acordo com o resultado.
 */
function atualizarPlacar(resultado) {
    let mensagem = '';
    let cor = '';

    // Limpa as classes de cor anteriores para evitar conflitos de estilo.
    elementos.resultadoMensagem.classList.remove('text-win', 'text-lose', 'text-draw', 'text-primary');

    if (resultado === 'vitoria') {
        placar.usuario++; // Incrementa o placar do usuário.
        mensagem = 'Você Ganhou!';
        cor = 'text-win';
    } else if (resultado === 'derrota') {
        placar.computador++; // Incrementa o placar do computador.
        mensagem = 'Você Perdeu!';
        cor = 'text-lose';
    } else { // Empate
        mensagem = 'Empate!';
        cor = 'text-draw';
    }

    // Atualiza os elementos no HTML com os novos valores.
    elementos.scoreUsuario.textContent = placar.usuario;
    elementos.scoreComputador.textContent = placar.computador;
    elementos.resultadoMensagem.textContent = mensagem;
    // Adiciona a classe Tailwind CSS para colorir a mensagem.
    elementos.resultadoMensagem.classList.add(cor); 
}
        
/*
 * Exibe os Ícones e Controla a Animação CSS.
 */
function exibirEscolhas(userChoice, compChoice) {
    // Passo 1: Limpeza. Garante que nenhum botão anterior continue selecionado.
    elementos.opcoesDivs.forEach(div => div.classList.remove('selected-choice'));

    // Passo 2: Mostra a escolha do usuário e ATIVA o Evento CSS.
    elementos.suaEscolhaIcon.textContent = icones[userChoice];
    // Adiciona a classe 'selected-choice' no botão, o que ativa a animação CSS (o 'pulse').
    document.getElementById(userChoice).classList.add('selected-choice');

    // Passo 3: Mostra a escolha do computador.
    elementos.compEscolhaIcon.textContent = icones[compChoice];
}

/*
 * Reinicia o Jogo (Função chamada pelo botão "Reiniciar Jogo").
 */
function reiniciarJogo() {
    // Zera as variáveis de estado.
    placar.usuario = 0;
    placar.computador = 0;
    
    // Atualiza os placares no DOM para '0'.
    elementos.scoreUsuario.textContent = '0';
    elementos.scoreComputador.textContent = '0';

    // Reseta a mensagem central para o estado inicial.
    elementos.resultadoMensagem.textContent = 'Faça sua jogada';
    elementos.resultadoMensagem.classList.remove('text-win', 'text-lose', 'text-draw');
    elementos.resultadoMensagem.classList.add('text-primary'); // Cor inicial

    // Reseta os ícones para '?'.
    elementos.suaEscolhaIcon.textContent = '?';
    elementos.compEscolhaIcon.textContent = '?';

    // Remove qualquer destaque de seleção.
    elementos.opcoesDivs.forEach(div => div.classList.remove('selected-choice'));
    // Garante que os botões estão ativos.
    desativarOpcoes(false);
}

/*
 * Controla o Clique (Evento: Desativar/Ativar).
 * Isso garante que a interação do usuário seja gerenciada corretamente.
 */
function desativarOpcoes(desativar) {
     elementos.opcoesDivs.forEach(div => {
        if (desativar) {
            // style.pointerEvents = 'none' é o comando para ignorar o clique do mouse no elemento.
            div.style.pointerEvents = 'none'; 
            div.classList.add('opacity-50'); // Efeito visual de desativado.
        } else {
            div.style.pointerEvents = 'auto'; // Permite o clique novamente.
            div.classList.remove('opacity-50');
        }
    });
}