const resumeData = {
    name: "Екатерина Паронько",
    title: "Графический дизайнер и дизайнер интерактивных проектов",
    about: "Создаю визуальные концепции, презентации, фотокниги, интерфейсы и интерактивные объекты.",
    photo: "🎨",
    experience: [
        {
            year: "2021–наст.",
            position: "Графический дизайнер",
            company: "Фриланс",
            description: "Создание фотокниг, постеров, макетов, презентаций, визуальных и интерактивных проектов."
        }
    ],
    education: [
        {
            year: "2022–2027",
            degree: "Бакалавр прикладной информатики в дизайне",
            school: "СПБГУПТД"
        }
    ],
    skills: [
        "Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign",
        "Графический дизайн", "UX/UI", "Прототипирование", "Типографика", "Композиция"
    ],
    portfolio: [
        {
            name: "Lumi — удобный робот для дыхательных практик",
            url: "https://docs.yandex.ru/docs/view?url=ya-disk-public%3A%2F%2FbMS3mHG0McWOBOe01pG1wbaHIIP0L6VRARV%2FVKdf9LYnP1htK8dX%2BMnLqBdwmEh%2Bq%2FJ6bpmRyOJonT3VoXnDag%3D%3D%3A%2FLumi-robot.pdf&name=Lumi-robot.pdf",
            icon: "👾🧘🏻‍♀️"
        },
        {
            name: "Lacoste — организация выставочного пространства с применением интерактивных технологий",
            url: "https://docs.yandex.ru/docs/view?url=ya-disk-public%3A%2F%2FbMS3mHG0McWOBOe01pG1wbaHIIP0L6VRARV%2FVKdf9LYnP1htK8dX%2BMnLqBdwmEh%2Bq%2FJ6bpmRyOJonT3VoXnDag%3D%3D%3A%2FОрганизация_выставочного_пространства.pdf&name=Организация_выставочного_пространства.pdf",
            icon: "🐊🏛️"
        },
        {
            name: "Фотокнига — вандализм или искусство",
            url: "https://docs.yandex.ru/docs/view?url=ya-disk-public%3A%2F%2FbMS3mHG0McWOBOe01pG1wbaHIIP0L6VRARV%2FVKdf9LYnP1htK8dX%2BMnLqBdwmEh%2Bq%2FJ6bpmRyOJonT3VoXnDag%3D%3D%3A%2FФотокнига.pdf&name=Фотокнига.pdf",
            icon: "📸📘"
        }
    ],
    contacts: {
        email: "ekaterinaparonko@mail.ru",
        telegram: "https://t.me/katyavasilek9",
        github: "https://github.com/ekaterinaparonko"
    }
};

function buildPage(data) {
    const pageContent = document.getElementById('pageContent');

    const initials = data.name.split(' ').map(word => word[0]).join('/');
    document.getElementById('logo').textContent = initials;

    const navigation = document.getElementById('navigation');
    const sectionIdentifiers = ['about', 'experience', 'education', 'skills', 'portfolio', 'contacts'];
    const sectionLabels = {
        about: 'Обо мне',
        experience: 'Опыт',
        education: 'Образование',
        skills: 'Навыки',
        portfolio: 'Портфолио',
        contacts: 'Контакты'
    };

    navigation.innerHTML = sectionIdentifiers
        .map(identifier => `<a href="#${identifier}">${sectionLabels[identifier]}</a>`)
        .join('');

    pageContent.innerHTML = `
        <section id="about" class="container">
            <div class="about__grid">
                <div class="about__photo">${data.photo}</div>
                <div class="about__information">
                    <h1 class="section__title">${data.name}</h1>
                    <p><strong>${data.title}</strong></p>
                    <p>${data.about}</p>
                </div>
            </div>
        </section>

        <section id="experience" class="container">
            <h2 class="section__title">Опыт работы</h2>
            <div class="timeline">
                ${data.experience.map(experienceItem => `
                    <div class="timeline__item">
                        <div class="timeline__year">${experienceItem.year}</div>
                        <div class="timeline__content">
                            <h3>${experienceItem.position}</h3>
                            <p>${experienceItem.company} — ${experienceItem.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <section id="education" class="container">
            <h2 class="section__title">Образование</h2>
            <div class="timeline">
                ${data.education.map(educationItem => `
                    <div class="timeline__item">
                        <div class="timeline__year">${educationItem.year}</div>
                        <div class="timeline__content">
                            <h3>${educationItem.degree}</h3>
                            <p>${educationItem.school}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <section id="skills" class="container">
            <h2 class="section__title">Навыки</h2>
            <div class="skills__grid">
                ${data.skills.map(skill => `<span class="skill__tag">${skill}</span>`).join('')}
            </div>
        </section>

        <section id="portfolio" class="container">
            <h2 class="section__title">Портфолио</h2>
            <div class="portfolio__grid">
                ${data.portfolio.map(portfolioItem => `
                    <div class="portfolio__card">
                        <div class="portfolio__icon">${portfolioItem.icon || '📄'}</div>
                        <h3>${portfolioItem.name}</h3>
                        <a href="${portfolioItem.url}" class="portfolio__link" target="_blank" rel="noopener noreferrer">
                            Открыть проект →
                        </a>
                    </div>
                `).join('')}
            </div>
        </section>

        <section id="contacts" class="container">
            <h2 class="section__title">Контакты</h2>
            <ul class="contacts__list">
                <li>Email: <a href="mailto:${data.contacts.email}">${data.contacts.email}</a></li>
                <li>Telegram: <a href="${data.contacts.telegram}" target="_blank">${data.contacts.telegram}</a></li>
                <li>GitHub: <a href="${data.contacts.github}" target="_blank">${data.contacts.github}</a></li>
            </ul>
            <button class="button button--primary" id="openModalButton" style="margin-top:20px;">Связаться</button>
        </section>
    `;
}

buildPage(resumeData);

document.addEventListener('click', (event) => {
    if (event.target.matches('.navigation a')) {
        event.preventDefault();

        const targetIdentifier = event.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetIdentifier);

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }

        navigation.classList.remove('active');
        burgerButton.classList.remove('active');
    }

    if (event.target.id === 'openModalButton') {
        document.getElementById('contactModal').classList.add('active');
    }

    if (event.target.id === 'modalCloseButton' || event.target.classList.contains('modal__overlay')) {
        document.getElementById('contactModal').classList.remove('active');
    }
});

const burgerButton = document.getElementById('burgerButton');
const navigation = document.getElementById('navigation');

burgerButton.addEventListener('click', () => {
    navigation.classList.toggle('active');
    burgerButton.classList.toggle('active');
});

document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message') || 'Без сообщения';
    const subject = `Сообщение от ${name}`;
    const body = `Имя: ${name}%0D%0AEmail: ${email}%0D%0AСообщение: ${message}`;

    window.location.href = `mailto:${resumeData.contacts.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

    document.getElementById('successMessage').style.display = 'block';

    this.reset();

    setTimeout(() => {
        document.getElementById('successMessage').style.display = 'none';
        document.getElementById('contactModal').classList.remove('active');
    }, 2000);
});