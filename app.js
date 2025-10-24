// Tasas de cambio aproximadas
const rates = {
  USD: 1,
  EUR: 0.95,
  GBP: 0.82,
  JPY: 149.3,
  CNY: 7.3,
  CAD: 1.37,
  AUD: 1.56,
  CHF: 0.9,
  MXN: 18.2,
  BRL: 5.4,
  KRW: 1380,
  INR: 83.1,
  RUB: 95,
  ARS: 940,
  CLP: 960,
  COP: 4120,
  SEK: 10.8,
  NOK: 10.6,
  ZAR: 18.5,
  TRY: 34.2
};

// Banderas de los países
const flags = {
  USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", JPY: "🇯🇵", CNY: "🇨🇳",
  CAD: "🇨🇦", AUD: "🇦🇺", CHF: "🇨🇭", MXN: "🇲🇽", BRL: "🇧🇷",
  KRW: "🇰🇷", INR: "🇮🇳", RUB: "🇷🇺", ARS: "🇦🇷", CLP: "🇨🇱",
  COP: "🇨🇴", SEK: "🇸🇪", NOK: "🇳🇴", ZAR: "🇿🇦", TRY: "🇹🇷"
};

// Referencias al DOM
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");
const datetime = document.getElementById("datetime");

// Cargar opciones
Object.keys(rates).forEach(code => {
  const optionFrom = document.createElement("option");
  optionFrom.value = code;
  optionFrom.textContent = `${flags[code]} ${code}`;

  const optionTo = optionFrom.cloneNode(true);
  fromCurrency.appendChild(optionFrom);
  toCurrency.appendChild(optionTo);
});

// Valores iniciales
fromCurrency.value = "USD";
toCurrency.value = "EUR";

// Conversión
convertBtn.addEventListener("click", () => {
  const amountValue = parseFloat(amount.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amountValue) || amountValue <= 0) {
    result.textContent = "⚠️ Por favor, ingrese un monto válido mayor a 0.";
    datetime.textContent = "";
    return;
  }

  const conversion = (amountValue / rates[from]) * rates[to];
  result.textContent = `${flags[from]} ${amountValue} ${from} = ${flags[to]} ${conversion.toFixed(2)} ${to}`;

  const now = new Date();
  datetime.textContent = `🕒 Última conversión: ${now.toLocaleString()}`;
});
