

async function connectToDatabase(banco) {
    console.log(`Conectando ao banco de dados ${banco}`);
    setTimeout(() => {
        console.log(`Conexão com o banco de dados ${banco} estabelecida`);
    }, 2000);
}

async function disconnectFromDatabase(banco) {
    console.log(`Desconectando do banco de dados ${banco}`);
    setTimeout(() => {
        console.log(`Desconexão com o banco de dados ${banco} concluída`);
    }, 2000);
}



export { connectToDatabase, disconnectFromDatabase };