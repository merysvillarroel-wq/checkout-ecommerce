// ========================================
2 // SECAO 1 - CARRINHO
3 // ========================================
4
5 function calcularSubtotal ( itens ) {
6 let subtotal = 0;
7
8 for (let item of itens ) {
9 subtotal += item . preco * item . quantidade ;
10 }
11
12 return subtotal ;
13 }
14
15 function contarItens ( itens ) {
16 // TODO : calcular a quantidade total
17 // de unidades presentes no carrinho .
18
19 return 0;
20 }
21
22
23 // ========================================
24 // SECAO 2 - CUPONS DE DESCONTO
25 // ========================================
26
27 function aplicarCupom ( subtotal , codigo ) {
28 let total = subtotal ;
29
30 if ( codigo === " DESC10 ") {
31 total = subtotal * 0.90;
32 }
33
34 // TODO : implementar o cupom DESC20 .
35
36 // TODO : implementar o cupom FRETEGRATIS .
37
38 // TODO : garantir que o valor nao seja negativo .
39
40 return total ;
41 }
42
43
44 // ========================================
45 // SECAO 3 - FINALIZACAO DA COMPRA
46 // ========================================
47
48 function finalizarCompra ( itens , codigoCupom ) {
49 const subtotal = calcularSubtotal ( itens ) ;
50 const total = aplicarCupom ( subtotal , codigoCupom ) ;
51
52 // TODO : calcular a quantidade total de itens .
53
54 // TODO : calcular o valor do desconto .
55
56 return {
57 quantidadeItens : 0 ,
58 subtotal : subtotal ,
59 desconto : 0 ,
60 total : total
4
61 };
62 }
63
64
65 // =======================================