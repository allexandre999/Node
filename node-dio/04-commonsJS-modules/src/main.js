const productsService = require("./service/products.js");

async function main()
{
    console.log("olá meu nome é system");
    await productsService.getFullName(1, "Produto 1");
    await productsService.getProductName("Produto 2");
}

main();