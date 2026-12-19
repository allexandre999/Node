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

async function getBlocoRandomico()
{
    const randomNumber = Math.random();
    let result = '';

    switch (true) {
        case (randomNumber < 0.33):
            result = 'RETA';
            break;
        case (randomNumber < 0.66):
            result = 'CURVA';
            break;
        default:
            result = 'CONFRONTO';
    }
    return result;
}

async function playRaceEngine(player1, player2)
{
    for (let round = 1; round <= 5; round++) {
        console.log(`🏆🚨 rodada ${round} `);
        let bloco = await getBlocoRandomico();
        console.log(`🏆🚨 bloco sorteado: ${bloco} `);
    }  
}

(async function main()
{
    console.log(`🏆🚨 corrida entre ${player1.NOME} e ${player2.NOME} começando!`)

    await playRaceEngine(player1, player2);
})();

