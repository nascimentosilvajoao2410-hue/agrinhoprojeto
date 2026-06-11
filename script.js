// Botão de contato
document.getElementById("contatoButton").addEventListener("click", function() {
    alert("Obrigado por entrar em contato! Em breve responderemos sua mensagem.");
});

// Rolagem suave para navegação
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});