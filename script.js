function simular(tipo) {
    const aguaElem = document.getElementById('agua');
    const producaoElem = document.getElementById('producao');
    const impactoElem = document.getElementById('impacto');
    const feedbackElem = document.getElementById('feedback');

    if (tipo === 'tradicional') {
        aguaElem.innerText = '0%';
        producaoElem.innerText = '100%';
        impactoElem.innerText = 'Alto Risco';
        impactoElem.style.color = '#c62828';
        
        feedbackElem.innerHTML = '<strong>Atenção:</strong> A aspersão comum desperdiça muita água por evaporação. O solo pode sofrer compactação a longo prazo e os custos com energia elétrica são mais altos.';
    } else if (tipo === 'sustentavel') {
        aguaElem.innerText = '+ 40%';
        producaoElem.innerText = '105%';
        impactoElem.innerText = 'Sustentável';
        impactoElem.style.color = '#2e7d32';
        
        feedbackElem.innerHTML = '<strong>Excelente escolha!</strong> O gotejamento leva a água direto à raiz da planta, reduzindo o desperdício em até 40%. Isso mantém a umidade ideal, melhorando a produtividade e preservando os recursos hídricos.';
    }
}