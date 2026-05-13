document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.cursor');
    const nameElement = document.getElementById('typewriter-name');
    const nameText = "JEAN WILFRIED";
    let index = 0;

    // 1. Gestion du curseur (uniquement si souris détectée et écran large)
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    } else {
        cursor.style.display = 'none'; // Cache sur mobile/tablette
    }

    // 2. Écriture automatique
    function typeWriter() {
        if (nameElement && index < nameText.length) {
            nameElement.innerHTML += nameText.charAt(index);
            index++;
            setTimeout(typeWriter, 150);
        }
    }
    typeWriter();

    // 3. Navigation active au scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});