 Consumo de API Pública 
 Objetivo
Este trabalho tem como objetivo investigar, consumir e apresentar uma API pública documentada em Swagger/OpenAPI, analisando seus principais aspectos arquiteturais e de uso.
A API escolhida foi a CoinGecko API, que fornece dados sobre criptomoedas.




 API Escolhida: CoinGecko
Propósito
A CoinGecko API disponibiliza informações sobre criptomoedas, incluindo preços, histórico de mercado, capitalização e dados gerais de moedas e exchanges.

Base URL


https://api.coingecko.com/api/v3

Principais Endpoints

GET /coins/list → Lista todas as moedas disponíveis.

GET /simple/price → Retorna preços atuais de moedas.

GET /coins/{id} → Detalhes de uma moeda específica.

GET /coins/{id}/market_chart → Histórico de preços e volume.

Autenticação
Uso básico: não exige autenticação.

Planos pagos: podem exigir API Key enviada no header.

Versionamento
Versão atual: v3, indicada no path da URL.

HATEOAS
A API não utiliza HATEOAS.
Os endpoints são independentes e não retornam links para navegação entre recursos.

Tipo de resposta
O formato padrão é JSON.