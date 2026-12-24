const { version } = require("react");

//Hidden const
const apiURL = 
{
    url: "https://api.example.com/products",
    method: "GET",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer your_api_token_here"
    }
}

//Hidden Function 
async function doBreakLine()
{
    console.log("\n");
}

async function getFullName(nrProductID, nmProductName) 
{
    await doBreakLine();
    console.log("product: "+nrProductID+"--"+nmProductName);
}

async function getProductName(nmProductName) 
{
    await doBreakLine();
    console.log("product: "+nmProductName);
}

async function getProductPrice(nrProductID, vlProductPrice)
{
    await doBreakLine();
    console.log("product: "+nrProductID+"--"+vlProductPrice);
}

async function getProductStock(nrProductID, qtProductStock)
{
    await doBreakLine();
    console.log("product: "+nrProductID+"--"+qtProductStock);
}

async function getProductCategory(nrProductID, nmProductCategory)
{
    await doBreakLine();
    console.log("product: "+nrProductID+"--"+nmProductCategory);
}

async function getProductDescription(nrProductID, dsProductDescription)
{
    await doBreakLine();
    console.log("product: "+nrProductID+"--"+dsProductDescription);
}   

const productType = {
    version: "digital",
    tax: "x1",
}

module.exports = {
    getFullName,
    getProductName,
    getProductPrice,
    getProductStock,
    getProductCategory,
    getProductDescription,
    productType,
};