import { connectToDatabase, disconnectFromDatabase } from "./utils/database.js";
import { setTimeout } from "node:timers/promises";


await connectToDatabase("meu_banco_de_dados");

console.log("hello world");

await setTimeout(5000);

console.log("processamento");

await disconnectFromDatabase("meu_banco_de_dados");
