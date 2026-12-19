const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0
}

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,  
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0
}

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

async function playRaceEngine(player1, player2)
{
    console.log(player1.NOME, player1.VELOCIDADE, player1.MANOBRABILIDADE, player1.PODER, player1.PONTOS)
    console.log(player2.NOME, player2.VELOCIDADE, player2.MANOBRABILIDADE, player2.PODER, player2.PONTOS)
}

(async function main()
{
    console.log(`🚨 corrida entre ${player1.NOME} e ${player2.NOME} começando!`)

    await playRaceEngine(player1, player2);
})();

