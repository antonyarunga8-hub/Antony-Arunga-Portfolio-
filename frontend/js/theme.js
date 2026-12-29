// Runs in <head>, before the page is painted, so the saved theme never flashes.
(function () {
    var theme = 'dark';
    try { theme = localStorage.getItem('theme') || 'dark'; } catch (e) { /* storage blocked */ }
    document.documentElement.classList.toggle('dark-mode', theme !== 'light');
    document.documentElement.classList.add('js');
    document.addEventListener('DOMContentLoaded', function () {
        document.body.classList.toggle('dark-mode', theme !== 'light');
    });
})();
