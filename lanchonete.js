(function() {
  const precoAcompanhamento = 2.00;
  let acompanhamentos = [];
  let contador = 0;

  const sanduiche = prompt("🍔 Bem-vindo à Lanchonete!\nDigite o nome do seu sanduíche:");

  if (!sanduiche) {
    alert("Nenhum sanduíche informado. Encerrando pedido.");
    return;
  }

  let item;

  do {
    item = prompt(`Digite o nome do acompanhamento nº ${contador + 1} (ou 'concluir' para finalizar):`);

    if (item && item.toLowerCase() === "concluir") {
      break;
    }

    if (item && item.trim() !== "") {
      acompanhamentos.push(item.trim());
      contador++;
    }

  } while (contador < 5);

  const valorTotal = 10 + (acompanhamentos.length * precoAcompanhamento);
  const listaAcomp = acompanhamentos.length > 0 ? acompanhamentos.join(", ") : "Nenhum";

  alert(
    `🍟 PEDIDO FINALIZADO 🍔\n\n` +
    `Sanduíche: ${sanduiche}\n` +
    `Acompanhamentos: ${listaAcomp}\n\n` +
    `Valor total: R$ ${valorTotal.toFixed(2)}`
  );
})();