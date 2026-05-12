
async function listarMoedas() {
  const response = await fetch("https://api.coingecko.com/api/v3/coins/list");
  const data = await response.json();
  console.log("Lista de moedas (primeiras 5):");
  console.log(data.slice(0, 5)); 
}


async function buscarPrecos() {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd,brl";
  const response = await fetch(url);
  const data = await response.json();
  console.log("Preços atuais:");
  console.log(data);
}


listarMoedas();
buscarPrecos();
