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

module.exports = {
    getFullName,
    getProductName
};