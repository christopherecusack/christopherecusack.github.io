import { $ } from './dom.js';

const sections = $('section');
const copyyear = $('#year');
const years = $('#years');
const footer = $('footer');

const isHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html';

copyyear.innerText = new Date().getFullYear();
years.innerText = new Date().getFullYear() - 2002;

const renderHeader = async () => {
    try {
        const header = $('header');
        const nav = await fetch('/partials/nav.html');

        header.innerHTML = await nav.text();


        const links = $('header nav a');
        const menuIcon = $('#menu-icon');
        const navBar = $('.navbar');

        const removeMenu = () => {
            menuIcon.classList.toggle('bx-x');
            navBar.classList.toggle('active');
        }

        menuIcon.onclick = () => {
            removeMenu();
        }

        links.forEach(link => {
            if (!isHomePage) {
                if (link.getAttribute('href').startsWith('#')) {
                    link.setAttribute('href', `/${link.getAttribute('href')}`);
                }
            }

            link.onclick = () => {
                removeMenu();
            }
        });

        if (sections.length !== undefined) {
            window.onscroll = function () {
                sections.forEach(section => {
                    let top = window.scrollY;
                    let offset = section.offsetTop - 100;
                    let height = section.offsetHeight;
                    let id = section.getAttribute('id');

                    if (top >= offset && top < offset + height) {
                        links.forEach(link => {
                            link.classList.remove('active');
                            $(`header nav a[href*=${id}]`).classList.add('active');
                        });

                        section.classList.add('show-animate');
                    } else {
                        section.classList.remove('show-animate');
                    }
                });

                header.classList.toggle('sticky', window.scrollY > 100);
                footer.classList.toggle('show-animate', this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight);
            }
        }
    }
    catch {
    }
}

await renderHeader();