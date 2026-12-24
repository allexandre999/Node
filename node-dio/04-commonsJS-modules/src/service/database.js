exports.connectToDatabase = async function() {
    // Simulate a database connection
    console.log("Connecting to the database...");
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate async operation
    console.log("Connected to the database.");
}

exports.disconnectFromDatabase = async function() {
    // Simulate closing the database connection
    console.log("Disconnecting from the database...");
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate async operation
    console.log("Disconnected from the database.");
}
