const VARIANT = 14;
const MODAL_DELAY = 60000; // 1 хвилина

// ===== 1. Системна інформація: зберегти в localStorage і показати у футері =====
function showSystemInfo() {
    localStorage.setItem('browser', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('language', navigator.language);
    localStorage.setItem('screen', `${screen.width}x${screen.height}`);

    const container = document.getElementById('storageInfo');
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const row = document.createElement('p');
        row.textContent = `${key}: ${localStorage.getItem(key)}`;
        container.append(row);
    }
}

// ===== 2. Коментарі із сервера =====
async function loadComments() {
    const container = document.getElementById('comments');

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        if (!response.ok) {
            throw new Error(`Код відповіді: ${response.status}`);
        }
        const comments = await response.json();

        container.textContent = '';
        for (const comment of comments) {
            const card = document.createElement('article');
            card.className = 'comment';

            // textContent, а не innerHTML: чужий текст не виконається як код (захист від XSS)
            const name = document.createElement('h3');
            name.textContent = comment.name;
            const body = document.createElement('p');
            body.textContent = comment.body;
            const email = document.createElement('small');
            email.textContent = comment.email;

            card.append(name, body, email);
            container.append(card);
        }
    } catch (error) {
        console.error(error);
        container.textContent = 'Не вдалося завантажити коментарі.';
    }
}

// ===== 3. Модальне вікно через 1 хвилину =====
function setupModal() {
    const overlay = document.getElementById('modalOverlay');

    setTimeout(() => {
        overlay.hidden = false;
    }, MODAL_DELAY);

    document.getElementById('closeModal').addEventListener('click', () => {
        overlay.hidden = true;
    });
}

// ===== 4. Денна тема з 07:00 до 21:00, нічна - в інший час =====
function isNight() {
    const hour = new Date().getHours();
    return hour < 7 || hour >= 21;
}

function setupTheme() {
    const button = document.getElementById('themeBtn');

    function setDark(dark) {
        document.body.classList.toggle('dark', dark);
        button.textContent = dark ? 'Денна тема' : 'Нічна тема';
    }

    let night = isNight();
    setDark(night);

    // Раз на хвилину перевіряємо, чи не настав час змінити тему
    setInterval(() => {
        if (isNight() !== night) {
            night = isNight();
            setDark(night);
        }
    }, 60000);

    button.addEventListener('click', () => {
        setDark(!document.body.classList.contains('dark'));
    });
}

showSystemInfo();
loadComments();
setupModal();
setupTheme();
