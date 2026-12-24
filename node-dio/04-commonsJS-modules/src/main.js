const {productType,getFullName, getProductDescription} = require("./service/products.js");
const config = require("./service/config.js");
const database = require("./service/database.js");


async function main()
{
    await database.connectToDatabase();
    console.log("carrinho de compras: ");
    console.log("version: " + config.devArea.version);
    await getFullName(1, "Produto 1");
    await getProductDescription(1, "Produto 1 descrição");

    console.log("ambiente producao: " + config.devArea.production);
    console.log("versão: " + config.devArea.version);
    console.log("dispositivo: " + config.client.device);

    console.log("taxa: " + productType.tax);
    await database.disconnectFromDatabase();
}

main();