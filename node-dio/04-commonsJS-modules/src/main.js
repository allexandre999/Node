const productsService = require("./service/products.js");
const config = require("./service/config.js");

async function main()
{
    console.log("carrinho de compras: ");
//     console.log("version: " + config.version);
//     await productsService.getFullName(1, "Produto 1");
//     await productsService.getProductName("Produto 2");

    console.log("ambiente producao: " + config.devArea.production);
    console.log("versão: " + config.devArea.version);
    console.log("dispositivo: " + config.client.device);
 }

main();