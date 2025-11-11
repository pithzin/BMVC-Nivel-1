document.addEventListener('DOMContentLoaded', () => {

    console.log('Arquivo script.js carregado com sucesso! Projeto BMVC I.');

    const botoesReserva = document.querySelectorAll('.reserve-button');

    botoesReserva.forEach(botao => {
        
        botao.addEventListener('click', () => {
            
            const listingId = botao.dataset.listingId;

            if (botao.classList.contains('solicitado')) {
                return; 
            }

            botao.textContent = 'Reserva Solicitada!';
            
            botao.classList.add('solicitado');
            
            botao.disabled = true;

            console.log(`Solicitação de reserva para o item ID: ${listingId} foi enviada.`);

        });
    });

    const loginBtn = document.querySelector('.login-button');

    loginBtn.addEventListener('mouseenter', () => {
        console.log('Mouse sobre o botão de login.');
    });

    loginBtn.addEventListener('mouseleave', () => {
        console.log('Mouse saiu do botão de login.');
    });

    const cityFilter = document.getElementById('city-filter');
    const applyFilterBtn = document.getElementById('apply-filter');
    const listingCards = document.querySelectorAll('.listing-card');

    applyFilterBtn.addEventListener('click', () => {
        const selectedCity = cityFilter.value;
        
        listingCards.forEach(card => {
            const cardCity = card.dataset.city;
            
            if (selectedCity === 'todas' || cardCity === selectedCity) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        console.log(`Filtro aplicado: ${selectedCity}`);
    });

    cityFilter.addEventListener('change', () => {
        applyFilterBtn.click();
    });

});