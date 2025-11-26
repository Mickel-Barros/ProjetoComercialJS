function calcularJuros(valor, dataVencimento) {
  const hoje = new Date();
  const diffMs = hoje - dataVencimento;
  const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (dias <= 0) return { diasAtraso: 0, juros: 0, total: valor, diasAtraso: 0 };
  const juros = valor * 0.025 * dias;
  return { diasAtraso: dias, juros, total: valor + juros, dias };
}

module.exports = { calcularJuros };
