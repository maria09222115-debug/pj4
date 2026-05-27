import chalk from "chalk";
import logSymbols from "log-symbols";

console.log(logSymbols.success, chalk.green.italic("servidor iniciado"));

console.log(logSymbols.error, chalk.red.italic("servidor com problema"));

console.log("hello estou rodando via script");
console.log("Iniciando servidor");

const { getFullName, productType } = require("./services/products");
const products = require("./services/products");

const config = require("./services/config");
const database = require("./services/database");

async function main() {
  console.log("carrinho compras:");

  getFullName("1", "teclado");
  products.getFullName("1", "teclado");

  console.log(productType);

  // product.getFullName("408", "mousepad");
  // product.getFullName("508", "mouse");
  // product.getProductLabel("mousepad");

  database.connectToDatabase("my-data");
}

main();