var ouvintes = [];
var nome;
while (ouvintes.length < 5) {
  nome = prompt("Digite o nome do ouvinte (ou pressione Enter para sair):");
  if (nome === "" || nome === null) {
    console.log("Encerrando a promoção...");
    break;
  }
  ouvintes.push(nome);
  console.log(`${nome} entrou na promoção!`);
}
console.log("🎉 Ganhadores da promoção Tech4FM 🎉");
for (var i = 0; i < ouvintes.length; i++) {
  console.log(`${i + 1}º lugar: ${ouvintes[i]}`);
}