// Array contendo os dados das 4 fotos
const photos = [
    { src: 'foto1.png', caption: 'He always felt like no one truly loved him' },
    { src: 'foto2.png', caption: 'But then, a sweet girl came into his life, like an unexpected blessing' },
    { src: 'foto3.png', caption: 'From that moment, his world changed in the most beautiful way' },
    { src: 'foto4.png', caption: 'Together they began a love story that finally made him feel complete' }
];

let currentIndex = 0; // Índice atual da foto (começa na 0)

// Referências aos elementos HTML
const imageElement = document.getElementById('story-image');
const captionElement = document.getElementById('image-caption');
const bodyElement = document.querySelector('body');

// --- Função Principal de Troca de Imagem com Transição ---
function changeImage() {
    // 1. Inicia o FADE OUT (Transição para Opacidade 0)
    imageElement.classList.add('fade-out');
    captionElement.classList.add('fade-out');
    
    // Calcula o próximo índice (circula de volta para 0 após a última foto)
    currentIndex = (currentIndex + 1) % photos.length;

    // A troca real deve ocorrer APÓS o fade out. 
    // Usamos um temporizador (setTimeout) com o mesmo tempo da transição no CSS (0.8s)
    setTimeout(() => {
        // 2. Troca o conteúdo (src e texto)
        const nextPhoto = photos[currentIndex];
        imageElement.src = nextPhoto.src;
        captionElement.textContent = nextPhoto.caption;
        
        // 3. Inicia o FADE IN (Transição de volta para Opacidade 1)
        // Remove a classe 'fade-out' e adiciona 'fade-in' para o CSS animar o retorno
        imageElement.classList.remove('fade-out');
        captionElement.classList.remove('fade-out');
        // Nota: A classe 'fade-in' não é estritamente necessária se a opacidade padrão for 1, 
        // mas é bom para garantir o fluxo.
        // No nosso CSS, apenas remover o 'fade-out' já faz a transição de volta para opacidade 1.
    }, 800); // 800 milissegundos = 0.8 segundos (deve ser igual ao 'transition' do CSS)
}

// Ouve o clique em QUALQUER lugar do corpo da página (document.body)
// para avançar para a próxima imagem.
bodyElement.addEventListener('click', changeImage);

