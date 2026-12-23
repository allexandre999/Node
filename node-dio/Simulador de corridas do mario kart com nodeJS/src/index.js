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

async function logRowResult(NomeJogador, bloco, diceResult, atributo, totalTestSkill){
     console.log(`🚨 ${NomeJogador} rolou 🎲 de ${bloco}: ${diceResult} + ${atributo} e totalizou ${totalTestSkill} `);
}

async function playRaceEngine(player1, player2)
{
    console.log(`🏆🚨 pontuação inicial: ${player1.NOME}: ${player1.PONTOS} x ${player2.NOME}: ${player2.PONTOS} `);
    console.log("\n");
    
    for (let round = 1; round <= 5; round++) {
        console.log(`🏆🚨 rodada ${round} `);
        let bloco = await getBlocoRandomico();
        console.log(`🏆🚨 bloco sorteado: ${bloco} `);
     

        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if (bloco === 'RETA') {
            totalTestSkill1 = player1.VELOCIDADE + diceResult1;
            totalTestSkill2 = player2.VELOCIDADE + diceResult2;
            await logRowResult(player1.NOME, bloco, diceResult1, player1.VELOCIDADE, totalTestSkill1);
            await logRowResult(player2.NOME, bloco, diceResult2, player2.VELOCIDADE, totalTestSkill2);
        }

        if (bloco === "CURVA") {
            totalTestSkill1 = player1.MANOBRABILIDADE + diceResult1;
            totalTestSkill2 = player2.MANOBRABILIDADE + diceResult2;
            await logRowResult(player1.NOME, bloco, diceResult1, player1.MANOBRABILIDADE, totalTestSkill1);
            await logRowResult(player2.NOME, bloco, diceResult2, player2.MANOBRABILIDADE, totalTestSkill2);
        }

        if (bloco === 'CONFRONTO') {
            let powerResult1 = player1.PODER + diceResult1;
            let powerResult2 = player2.PODER + diceResult2;
            console.log(`🚨 ${player1.NOME} confrontou com ${player2.NOME}! `);
            await logRowResult(player1.NOME, bloco, diceResult1, player1.PODER, powerResult1);
            await logRowResult(player2.NOME, bloco, diceResult2, player2.PODER, powerResult2);
        

            if (powerResult1 > powerResult2 && player2.PONTOS > 0)
            {
                player2.PONTOS--;
                console.log(`🏆🚨 ${player1.NOME} venceu o confronto e ${player2.NOME} perdeu 1 ponto! `);
            }

            if (powerResult2 > powerResult1 && player1.PONTOS > 0)
            {
                player1.PONTOS--;
                console.log(`🏆🚨 ${player2.NOME} venceu o confronto e ${player1.NOME} perdeu 1 ponto! `);
            }

            powerResult1 === powerResult2 ? console.log(`🏆🚨 ${bloco} empatou! Nenhum ponto modificado! `) : "";

        }
        console.log("\n");

        if (totalTestSkill1 > totalTestSkill2) {
            player1.PONTOS++;
            console.log(`🏆🚨 ${player1.NOME} venceu a rodada ${round} `);
        }else if (totalTestSkill2 > totalTestSkill1) {
            player2.PONTOS++;
            console.log(`🏆🚨 ${player2.NOME} venceu a rodada ${round} `);
        }else{
            console.log(`🏆🚨 rodada ${round} empatou! `);
        }

        console.log(`🏆🚨 pontuação atual: ${player1.NOME}: ${player1.PONTOS} x ${player2.NOME}: ${player2.PONTOS} `);
        console.log("\n ----------------------------------------------------------------------------------------------");
    }
    await declareWinner(player1, player2);
    console.log("\n");
}

async function declareWinner(player1, player2) {
    console.log(`🏆🚨 pontuação final: ${player1.NOME}: ${player1.PONTOS} x ${player2.NOME}: ${player2.PONTOS} `);
    if (player1.PONTOS > player2.PONTOS) {
        console.log(`🏆🚨 ${player1.NOME} é o campeao!`);
    }else if (player2.PONTOS > player1.PONTOS) {
        console.log(`🏆🚨 ${player2.NOME} é o campeao!`);
    }
    else{
        console.log(`🏆🚨 A corrida empatou!`);
    }
}

async function exibirarAtributosJogadores(player1, player2) {
    console.log(`jogador 1: ${player1.NOME}
             🏎️ velocidade: ${player1.VELOCIDADE}
             ⤴️ manobrabilidade: ${player1.MANOBRABILIDADE}
             🗡️ poder: ${player1.PODER} `);
    console.log(`jogador 2: ${player2.NOME}
             🏎️ velocidade: ${player2.VELOCIDADE}
             ⤴️ manobrabilidade: ${player2.MANOBRABILIDADE}
             🗡️ poder: ${player2.PODER} `);
}

(async function main()
{
    await exibirarAtributosJogadores(player1, player2);
    console.log(`🏆🚨 corrida entre ${player1.NOME} e ${player2.NOME} começando!`)
    console.log("\n");

    await playRaceEngine(player1, player2);
})();

