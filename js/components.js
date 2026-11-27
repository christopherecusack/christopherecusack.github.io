import { $ } from './dom.js';

const header = $('header');

const renderHeader = async () => {
    try {
        const nav = await fetch('/partials/nav.html');

        header.innerHTML = await nav.text();
    }
    catch {
    }
}

await renderHeader();