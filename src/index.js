const { getVendas, getEstoque } = require('./models/sampleData');
const commissionService = require('./services/commissionService');
const stockService = require('./services/stockService');
const financeService = require('./services/financeService');

console.log("=== Sistema Comercial / Estoque / Juros (Node.js) ===");

const vendas = getVendas();
const comissoes = commissionService.calcularComissoes(vendas);
console.log("\n--- Comissões ---");
for (const [vendedor, valor] of Object.entries(comissoes)) {
  console.log(`${vendedor}: R$ ${valor.toFixed(2)}`);
}

const estoque = getEstoque();
const mov1 = stockService.movimentar(estoque, 101, 20, "Entrada de canetas");
console.log(`\nMovimento #${mov1.id}: Estoque final = ${mov1.estoqueFinal}`);

const resultado = financeService.calcularJuros(1000, new Date('2025-01-10'));
console.log(`\nDias atraso: ${resultado.diasAtraso} | Juros: R$ ${resultado.juros.toFixed(2)} | Total: R$ ${resultado.total.toFixed(2)}`);
