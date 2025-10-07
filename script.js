// Toggle sidebar on mobile
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.header__burger');
    const sidebar = document.querySelector('.sidebar');
    const main = document.querySelector('.main');

    if (burger && sidebar) {
        burger.addEventListener('click', () => {
            sidebar.classList.toggle('is-open');
        });

        // Close sidebar when clicking outside
        main.addEventListener('click', (e) => {
            if (sidebar.classList.contains('is-open') && !sidebar.contains(e.target)) {
                sidebar.classList.remove('is-open');
            }
        });
    }
});

