const respostaCorreta = "javascript";
var acertou = false;
for (let tentativa = 1; tentativa <= 3; tentativa++) {
  const resposta = prompt(`Tentativa ${tentativa}: Digite sua resposta`);

  if (resposta && resposta.toLowerCase() === respostaCorreta) {
    alert("🎉 Você acertou! Parabéns!");
    acertou = true;
    break;
  } else {
    alert("❌ Resposta incorreta!");
  }
}
if (!acertou) {
  alert("😢 Suas tentativas acabaram. Tente novamente mais tarde!");
}