function calcularComissao(valor) {
  if (valor < 100) return 0;
  if (valor < 500) return valor * 0.01;
  return valor * 0.05;
}

function calcularComissoes(vendas) {
  const totals = {};
  for (const v of vendas) {
    const c = calcularComissao(v.valor);
    if (!totals[v.vendedor]) totals[v.vendedor] = 0;
    totals[v.vendedor] += c;
  }
  return totals;
}

module.exports = { calcularComissoes };
