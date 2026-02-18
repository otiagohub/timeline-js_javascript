'use strict';

// Selecionando os elementos animáveis
const elementos = document.querySelectorAll("[data-anime]");

// Criando o observador
const observadorEvento = new IntersectionObserver( (itens) => { 
    itens.forEach( (item) => {
        if(item.isIntersecting){
            item.target.classList.add("aparecer");
        } else {
            item.target.classList.remove("aparecer");
        }
    })  
},{
    // Limite/Limiar: define quanto do elemento precisa estar visivel
    threshold: 0.2,
});

// Mandando observar cada elemento existente na lista de elementos
elementos.forEach( (elemento) => {
    observadorEvento.observe(elemento);
})


/* Lógica do sentinela do topo da página e do botão/link voltar */
const botaoTopo = document.querySelector("#botao-topo");
const sentinela = document.querySelector("#marcador-topo");

const observadorTopo = new IntersectionObserver( (itens) => {
    /* Como estamos observando apenas 1 elemento (marcador-topo, sentinela), pegamos a primeira posição do array de itens */
    const item = itens[0];

    /* Verificar se NÃO está visível */
    if(!item.isIntersecting){
        // Mostrar o botão
        botaoTopo.classList.add("visivel");
        botaoTopo.setAttribute("aria-hidden", "false");
    } else {
        botaoTopo.classList.remove("visivel");
        botaoTopo.setAttribute("aria-hidden", "true");
    }
});

// Ativando o observador para observar o marcador-topo (sentinela)
observadorTopo.observe(sentinela);


/* Lógica para a barra de progresso */
const barraProgresso = document.querySelector(".barra-de-progresso");

// "Ouvir/monitorar" a rolagem da página
window.addEventListener("scroll", () => {
    
    /* Calculando a altura total que pode ser rolada
    Altura total do conteúdo - Altura visível da janela (viewport) */
    const alturaTotal = document.body.scrollHeight - window.innerHeight;

    /* Calculando a porcentagem já percorrida da página
    Pegamos scrollY (qtd de pixels já rolados verticalmente), dividimos
    pelo total rolável e multiplicamos por 100. Usamos o min(100)
    para garantir que o valor nunca ultrapasse 100.  */
    const progresso = Math.min( 100, (window.scrollY / alturaTotal) * 100 );

    /* Atualizando visualmente a largura da barra de progresso */
    barraProgresso.style.width = `${progresso}%`;

    /* Atualizando o valor do atributo aria-valuenow, importante para
    ferramentas de acessibilidade */
    barraProgresso.setAttribute("aria-valuenow", Math.round(progresso));    
});