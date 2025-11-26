let idGerador = 1;

function movimentar(estoque, codigoProduto, quantidade, descricao) {
  const produto = estoque.find(p => p.codigoProduto === codigoProduto);
  if (!produto) throw new Error("Produto não encontrado");
  produto.estoque += quantidade;
  const movimento = {
    id: idGerador++,
    descricao,
    codigoProduto,
    quantidade,
    estoqueFinal: produto.estoque
  };
  return movimento;
}

module.exports = { movimentar };
