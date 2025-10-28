    // Script para o carrossel de atrações
        document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.querySelector('.carousel-container');
            const items = document.querySelectorAll('.carousel-item');
            const prevBtn = document.querySelector('.carousel-btn.prev');
            const nextBtn = document.querySelector('.carousel-btn.next');
            let currentIndex = 0;
            
            function updateCarousel() {
                carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
            }
            
            nextBtn.addEventListener('click', function() {
                currentIndex = (currentIndex + 1) % items.length;
                updateCarousel();
            });
            
            prevBtn.addEventListener('click', function() {
                currentIndex = (currentIndex - 1 + items.length) % items.length;
                updateCarousel();
            });
            
            // Auto-advance the carousel every 5 seconds
            setInterval(function() {
                currentIndex = (currentIndex + 1) % items.length;
                updateCarousel();
            }, 5000);
            
            // Script para as abas de programação
            const tabBtns = document.querySelectorAll('.tab-btn');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Remove active class from all buttons and content
                    tabBtns.forEach(b => b.classList.remove('active'));
                    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                    
                    // Add active class to clicked button and corresponding content
                    this.classList.add('active');
                    document.getElementById(this.dataset.day).classList.add('active');
                });
            });
            
            // Sistema de compra de ingressos
            const modal = document.getElementById('purchaseModal');
            const closeModal = document.querySelector('.close-modal');
            const closeSuccess = document.getElementById('closeSuccess');
            const ticketButtons = document.querySelectorAll('.ticket-btn');
            const purchaseForm = document.getElementById('purchaseForm');
            const successMessage = document.getElementById('successMessage');
            const ticketForm = document.getElementById('ticketForm');
            const ticketTypeInput = document.getElementById('ticketType');
            const ticketQuantityInput = document.getElementById('ticketQuantity');
            const decreaseQtyBtn = document.getElementById('decreaseQty');
            const increaseQtyBtn = document.getElementById('increaseQty');
            const summaryType = document.getElementById('summaryType');
            const summaryQuantity = document.getElementById('summaryQuantity');
            const summaryPrice = document.getElementById('summaryPrice');
            const summaryTotal = document.getElementById('summaryTotal');
            
            let currentTicketType = '';
            let currentTicketPrice = 0;
            
            // Abrir modal ao clicar em um botão de compra
            ticketButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    currentTicketType = this.dataset.ticketType;
                    currentTicketPrice = parseFloat(this.dataset.price);
                    
                    // Atualizar o formulário com os dados do ingresso
                    ticketTypeInput.value = currentTicketType.toUpperCase();
                    updateSummary();
                    
                    // Exibir o modal
                    modal.style.display = 'block';
                    purchaseForm.style.display = 'block';
                    successMessage.style.display = 'none';
                });
            });
            
            // Fechar modal
            closeModal.addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            closeSuccess.addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            // Fechar modal ao clicar fora dele
            window.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
            
            // Controles de quantidade
            decreaseQtyBtn.addEventListener('click', function() {
                let currentQty = parseInt(ticketQuantityInput.value);
                if (currentQty > 1) {
                    ticketQuantityInput.value = currentQty - 1;
                    updateSummary();
                }
            });
            
            increaseQtyBtn.addEventListener('click', function() {
                let currentQty = parseInt(ticketQuantityInput.value);
                if (currentQty < 10) {
                    ticketQuantityInput.value = currentQty + 1;
                    updateSummary();
                }
            });
            
            ticketQuantityInput.addEventListener('change', function() {
                let value = parseInt(this.value);
                if (value < 1) this.value = 1;
                if (value > 10) this.value = 10;
                updateSummary();
            });
            
            // Atualizar resumo da compra
            function updateSummary() {
                const quantity = parseInt(ticketQuantityInput.value);
                const total = currentTicketPrice * quantity;
                
                summaryType.textContent = currentTicketType.toUpperCase();
                summaryQuantity.textContent = quantity;
                summaryPrice.textContent = `R$ ${currentTicketPrice.toFixed(2)}`;
                summaryTotal.textContent = `R$ ${total.toFixed(2)}`;
            }
            
            // Processar formulário de compra
            ticketForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Aqui normalmente enviaríamos os dados para um servidor
                // Por enquanto, apenas simulamos uma compra bem-sucedida
                
                // Exibir mensagem de sucesso
                purchaseForm.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Limpar formulário
                ticketForm.reset();
                ticketQuantityInput.value = 1;
            });
        });