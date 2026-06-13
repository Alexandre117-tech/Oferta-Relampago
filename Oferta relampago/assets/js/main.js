document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();

  // Cronómetro
  let timeLeft = 3600 * 2.5;
  const timerElements = document.querySelectorAll('.timer-display');
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      const formatted = formatTime(timeLeft);
      timerElements.forEach(el => el.textContent = formatted);
    }
  }, 1000);

  // Modal Handlers
  const modal = document.getElementById('checkout-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContent = document.getElementById('modal-content');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtns = document.querySelectorAll('.close-modal-btn'); // Seleciona os botões "X"
  const formStep = document.getElementById('form-step');
  const successStep = document.getElementById('success-step');
  const checkoutForm = document.getElementById('checkout-form');

  const openModal = () => {
    modal.classList.remove('pointer-events-none', 'opacity-0');
    modal.classList.add('opacity-100');
    modalContent.classList.remove('scale-95', 'translate-y-4');
    modalContent.classList.add('scale-100', 'translate-y-0');
  };

  const closeModal = () => {
    modalContent.classList.remove('scale-100', 'translate-y-0');
    modalContent.classList.add('scale-95', 'translate-y-4');
    setTimeout(() => {
      modal.classList.remove('opacity-100');
      modal.classList.add('pointer-events-none', 'opacity-0');
      formStep.classList.remove('hidden');
      if(successStep) successStep.classList.add('hidden');
      checkoutForm.reset();
    }, 200);
  };

  // Eventos para abrir e fechar
  openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
  modalBackdrop.addEventListener('click', closeModal);
  
  // SOLUÇÃO: Vincula a função closeModal a todos os botões com a classe .close-modal-btn
  closeModalBtns.forEach(btn => btn.addEventListener('click', closeModal));

  // Submissão do Formulário
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!document.getElementById('confirmed-availability').checked) {
      alert('Por favor, confirme que estará disponível para receber a encomenda.');
      return;
    }

    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const location = document.getElementById('delivery-location').value.trim();
    
    let message = `*NOVO PEDIDO - JUMPSTART 4 EM 1*\n\n*Cliente:* ${name}\n*Telefone:* ${phone}\n*Local:* ${location}\n\n*Total:* 3.850 MT`;
    const whatsappUrl = `https://wa.me/258878601481?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
    
    if(document.getElementById('backup-whatsapp-link')) {
      document.getElementById('backup-whatsapp-link').href = whatsappUrl;
    }

    if(formStep) formStep.classList.add('hidden');
    if(successStep) successStep.classList.remove('hidden');
  });
});
