## Manuel Store

### Desafio
**Desenvolva uma API Web utilizando Node com NestJs que receba, em formato JSON, uma lista de pedidos. Cada pedido contém uma lista de produtos, cada um com suas dimensões (altura, largura, comprimento).
A API deve processar cada pedido e determinar a melhor forma de embalar os produtos, selecionando uma ou mais caixas para cada pedido e especificando quais produtos vão em cada caixa.**


_Início dos trabalhos: 2025-09-19 18h_

> npx nest new manuel_store
> npm i @nestjs/cli --save-dev

> npm run nest generate module tasks - [Conecta controler e service]
> npm run nest generate controller tasks - [rotas]
> npm run nest generate service tasks - [service]

> Criação das interfaces do pacote -> [interfaces/IPackage e interfaces/IProduct]


### Algoritmo
> Função recursiva - `recursivePatcher()`
  >> * Recebe uma lista de pedidos
  >> * Ordena as dimensões
  >> * Seleciona a melhor alocação dos produtos
  >> * Tenta colocar tudo na mesma caixa
  >> * Divide o pedido e repete o processo, coloca o produto isolado em uma caixa separada

### Desafios
> Certamente o maior desafio foi desenvolver um algoritmo não heurístico, não encontrei nenhuma lib confiável. Todas que achei estão depreciadas e me retornavam falsos positivos;
> O mock enviado está com informações falso positivos, o que me fez ter uma grande dor de cabeça 😪

### Como iniciar a aplicação?

> docker compose up

ou

> npm i
> npm start

### O que falta fazer?

> Terminar a implentação de login usando OAuth e JWT
