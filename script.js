const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const theme = document.querySelector('#theme');
let dark = false;
function setMenu(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { setMenu(false); if (window.innerWidth < 1000) document.querySelector(link.getAttribute('href')).setAttribute('tabindex', '-1'); if (window.innerWidth < 1000) document.querySelector(link.getAttribute('href')).focus(); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
theme.addEventListener('click', () => {
    dark = !dark;
    document.body.classList.toggle('dark', dark);
    theme.textContent = dark ? 'Light mode' : 'Dark mode';
    theme.setAttribute('aria-pressed', String(dark));
});
const projects = [
    {title:'Website Development', description:'A sample responsive website using HTML, CSS and JavaScript.', image:'images/project1.jpg', alt:'Illustration of a website layout'},
    {title:'Scrum Project Plan', description:'A sample plan organizing tasks, sprint goals and team responsibilities.', image:'images/project2.jpg', alt:'Illustration of a task board'},
    {title:'Event Management', description:'A sample event plan covering logistics, staffing and guest services.', image:'images/project3.jpg', alt:'Illustration of an event site layout'}
];
const projectJSON = JSON.stringify(projects);
const projectData = JSON.parse(projectJSON);
function showProjects(items) {
    const gallery = document.querySelector('#gallery');
    for (const item of items) {
        const card = document.createElement('article');
        card.className = 'project';
        const image = document.createElement('img');
        image.src = item.image; image.alt = item.alt; image.loading = 'lazy'; image.width = 640; image.height = 480;
        const heading = document.createElement('h3'); heading.textContent = item.title;
        const text = document.createElement('p'); text.textContent = item.description;
        card.append(image, heading, text); gallery.append(card);
    }
}
showProjects(projectData);
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#feedback');
form.addEventListener('invalid', event => { feedback.textContent = 'Please check the ' + event.target.name + ' field: ' + event.target.validationMessage; }, true);
form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.elements.namedItem("name").value.trim().length < 2 || form.message.value.trim().length < 10) {
        feedback.textContent = 'Enter a valid name and a message of at least 10 characters.';
        (form.elements.namedItem("name").value.trim().length < 2 ? form.elements.namedItem("name") : form.message).focus();
        return;
    }
    feedback.textContent = 'Thank you! Your form passed validation. No message was sent.';
    form.reset();
});
