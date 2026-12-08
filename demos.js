"use strict";

const byId = (id) => document.getElementById(id);

byId("chat-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const field = byId("message");
  const message = field.value.trim();
  if (!message) {
    field.setCustomValidity("Digite uma mensagem para enviar.");
    field.reportValidity();
    return;
  }
  byId("sender").textContent = message;
  byId("receiver").textContent = message;
  field.value = "";
  field.focus();
});
byId("message")?.addEventListener("input", (event) => event.target.setCustomValidity(""));

const addresses = {
  se: ["Praça da Sé", "Sé", "São Paulo", "SP"],
  masp: ["Avenida Paulista", "Bela Vista", "São Paulo", "SP"]
};
byId("cep")?.addEventListener("change", (event) => {
  const values = addresses[event.target.value];
  byId("address").querySelectorAll("dd").forEach((field, index) => {
    field.textContent = values[index];
  });
});

const operations = {
  POST: ["/cadastro", "O formulário envia os dados de um novo interessado."],
  GET: ["/cadastro/1", "A interface consulta o registro com o identificador 1."],
  PUT: ["/cadastro/1", "O formulário envia os dados atualizados do registro 1."],
  DELETE: ["/cadastro/1", "O servidor recebe o pedido de exclusão do registro 1."]
};
byId("operation")?.addEventListener("change", (event) => {
  const method = event.target.value;
  const [path, note] = operations[method];
  byId("route").textContent = method + " " + path;
  byId("operation-note").textContent = note;
});

const banners = [
  ["assets/kronus-banner.webp", "Campanha de Black Friday da vitrine Krönus"],
  ["assets/kronus2-banner.webp", "Banner da vitrine Krönus com um mouse para jogos"]
];
let slide = 0;
function changeSlide(step) {
  slide = (slide + step + banners.length) % banners.length;
  const [src, alt] = banners[slide];
  byId("banner").src = src;
  byId("banner").alt = alt;
  byId("position").textContent = (slide + 1) + " de " + banners.length;
}
byId("previous")?.addEventListener("click", () => changeSlide(-1));
byId("next")?.addEventListener("click", () => changeSlide(1));
