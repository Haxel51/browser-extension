// 🌞🌙 Simple Light/Dark Mode Toggle for 8-Year-Olds! 🌞🌙
// This is like a magic button that changes colors!

// Step 1: Find the magic button (the sun/moon icon)
const magicButton = document.querySelector('.toggle');

// Step 2: Find the whole page (like finding your favorite coloring book)
const wholePage = document.body;

// Step 3: Check if we saved the magic color before
// This is like remembering if you picked light or dark last time
let savedColor = localStorage.getItem('theme') || 'light';
wholePage.classList.add(savedColor);

// Step 4: Change the magic button picture
// This is like switching between sun and moon pictures
function changeButtonPicture(theme) {
    const picture = magicButton.querySelector('img');
    if (theme === 'dark') {
        picture.src = 'assests/images/icon-moon.svg';
        picture.alt = 'moon icon';
    } else {
        picture.src = 'assests/icon-sun.svg';
        picture.alt = 'sun icon';
    }
}

// Step 5: Start with the saved color
changeButtonPicture(savedColor);

// Step 6: When you click the magic button...
// This is like pressing a magic button to change colors
magicButton.addEventListener('click', function() {
    // If it's dark, make it light
    if (wholePage.classList.contains('dark')) {
        wholePage.classList.remove('dark');
        wholePage.classList.add('light');
        localStorage.setItem('theme', 'light');
        changeButtonPicture('light');
    } 
    // If it's light, make it dark
    else {
        wholePage.classList.remove('light');
        wholePage.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        changeButtonPicture('dark');
    }
});

// Step 7: Start with the saved color
changeButtonPicture(savedColor);
