document.addEventListener('DOMContentLoaded', function() {

    const color_box = document.getElementById('color-box');
    const btn = document.getElementById('change-color-btn');

    function getRandomColor() {
     let r = Math.floor(Math.random() * 256);
     let g = Math.floor(Math.random() * 256);
     let b = Math.floor(Math.random() * 256);
     return `rgb(${r}, ${g}, ${b})`;
    }

    btn.addEventListener('click', function() {
        color_box.style.backgroundColor = getRandomColor();
    });
});
