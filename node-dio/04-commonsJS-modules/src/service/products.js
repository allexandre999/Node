async function getFullName(nrProductID, nmProductName) 
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+nmProductName);
}

async function getProductName(nmProductName) 
{
    console.log("\n");
    console.log("product: "+nmProductName);
}

async function getProductPrice(nrProductID, vlProductPrice)
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+vlProductPrice);
}

async function getProductStock(nrProductID, qtProductStock)
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+qtProductStock);
}

async function getProductCategory(nrProductID, nmProductCategory)
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+nmProductCategory);
}

async function getProductDescription(nrProductID, dsProductDescription)
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+dsProductDescription);
}   

async function getProductType(nrProductID, nmproductType)
{
    console.log("\n");
    console.log("product: "+nrProductID+"--"+nmproductType);
}

module.exports = {
    getFullName,
    getProductName,
    getProductPrice,
    getProductStock,
    getProductCategory,
    getProductDescription,
    getProductType,
};