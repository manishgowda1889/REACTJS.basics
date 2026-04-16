async function convert() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("from").value;
  let to = document.getElementById("to").value;

  let res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
  let data = await res.json();

  let rate = data.rates[to];
  let total = amount * rate;

  document.getElementById("result").innerText =
    total + " " + to;
}