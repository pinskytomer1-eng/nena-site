// Example conversations. The replies follow the wording the real bot uses
// (src/formatting/formatItinerary.ts, src/pipeline/reminders.ts).
const conversations = {
  agora: [
    ["me", "Tô no Centro, quero ir pra Juquehy"],
    ["nena", "O ônibus passa em 19 min. Até o ponto são 6 min a pé, então dá pra sair em até 13 min."],
    ["nena", "Pega o Boraceia / Centro às 14:19, no ponto da Rodoviária.\nVocê chega lá pelas 15:50, uns 1h50min de viagem."],
  ],
  depois: [
    ["me", "Preciso chegar em Maresias amanhã às 8h"],
    ["nena", "De onde você vai sair?"],
    ["me", "Do Centro"],
    ["nena", "Pega o Boraceia / Centro às 06:40, no ponto da Rodoviária.\nVocê chega lá pelas 07:45, uns 1h10min de viagem."],
  ],
  aviso: [
    ["nena", "Quer que eu te avise na hora de sair?"],
    ["me", "Quero"],
    ["nena", "Beleza! Te aviso 5 minutos antes e na hora de sair (14:13)."],
    ["nena", "Hora de sair!"],
  ],
};

const log = document.querySelector("#conversa");
const buttons = document.querySelectorAll("[data-conversa]");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
    log.replaceChildren(
      ...conversations[button.dataset.conversa].map(([who, text]) => {
        const p = document.createElement("p");
        p.className = `msg ${who}`;
        p.textContent = text;
        return p;
      }),
    );
  });
}
