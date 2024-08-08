# JS, HTML, CSS

This is a JS task where you will be building a simple site using JS, HTML, CSS. This site will consists of two pages that will be given one after another.

First Page:

It's a Landing page, this landing page will work as a portal (login) to the second page.
This page will contain a form that consist of two textfields (one for the email and the second for the password) and a submit button called login.

Upon submitting the form you should validate the user's input according to a static email and password added to the code (it can be your email and whatever password you want and its should be case sensitive), after that, we have two cases:

1- the entered values match what we have, we login and see the second page which has a text saying "This page is the second page of this task and its not built yet"
2- if the values do not match, we will need to alert the user that something is wrong.

Please note that the textfields should not be empty, if the user clicks on the button while any one of the fields are still empty we need to alert that user's that those fields are required fields.

Acceptance criteria:
1- the page should be responsive - use the breakpoint values in the image called breakpoints
2- Only Vanilla JS is allowed, please do not use any external libraries or third party.
3- Please use vanilla CSS.
4- use the image landing-login as a reference (please note, you can build it the way you want, the page is just a reference to to get an idea how it looks like)
5- the alert I want is not a snackbar but an inline message that appears (please refer to alert reference image to understand how it should look)

---

Second Page:

The second page will be a landing page as well that will display Pokemon information in cards form. This page will display around 150 random pokemon in each render/load.

Feature list:
1- Order the Pokemons' list ​ alphabetically (case insensitive)
2- Cards should display Poke's name, number.
3- Upon clicking any poke card, I want to be able to see it's stats (such as special-attack, hp etc..) by numbers, those states should be displayed using a pop up or a drawer.
4- search bar, I want to be able to search for a pokemon within the displayed pokes by name. I want this to be dynamic as I want to see the card being sorted with every char I type
5- when hovering over cards, I want to see small animation of the current hovered card to be raised up.

EXTRA features:
once the above is done and you you feel like doing the below:
1- Card now should display Poke's name, number, types and base experience
2- Order the the pokes depending on their base experience (strongest to weakest) - you can add a filter button that says "Filter Strength" and besides it add a new button called "Reset" which on click, resets the pokes to alphabetic order

Acceptance criteria:
1- Use the following public API: https://pokeapi.co/
2- the page should be responsive - use the breakpoint values in the image called breakpoints
3- Only Vanilla JS is allowed, please do not use any external libraries or third party.
4- Please use vanilla CSS.
6- Handle edge cases like validation, errors and placeholders and add needed loaders
7- use localStorage to help you our with filtering and data manipulations

NOTES:
1- there is two images called poke2 and stats , please use them as a reference
2- here is an already done website with a lot of features to help our when you are confused https://pokeapi.webflow.io/

---

MORE LEARNING MATERIALS WHEN YOU WANT:
○ Introduction to JavaScript: https://www.youtube.com/watch?v=W6NZfCO5SIk
○ JavaScript and the DOM: https://www.youtube.com/watch?v=wKBu_dEaF9E
○ API integration in vanilla JS https://hojaleaks.com/4-steps-to-integrate-apis-in-vanilla-javascript --> IMPORTANT
difference between promises and async/await: https://medium.com/version-1/difference-between-promise-and-async-await-95e453182f55 , https://www.naukri.com/code360/library/difference-between-promise-and-async-await

● TOOLS:
○ ESLint: https://www.youtube.com/watch?v=mfGkKlMDfwQ
○ Browser DevTools: https://www.youtube.com/watch?v=x4q86IjJFag

● Best practices
○ KISS, YAGNI, DRY, SOLID: https://www.youtube.com/watch?v=0onAkQAE7AY
○ JavaScript Best Practices and Naming Conventions: https://www.youtube.com/watch?v=RMN_bkZ1KM0
○ clean code practices: https://dev.to/favourmark05/writing-clean-code-best-practices-and-principles-3amh

● CSS
○ Vanilla CSS vs. Bootstrap vs. TailwindCSS: https://www.youtube.com/watch?v=vmXIGdP8KN8
○ Most Important CSS Properties with Example: https://www.youtube.com/watch?v=mcSdH1-5tGA
○ The Box Model: https://www.youtube.com/watch?v=rIO5326FgPE
○ Complete guide to flexbox: https://css-tricks.com/snippets/css/a-guide-to-flexbox/
○ A Complete guide to CSS Grid: https://css-tricks.com/snippets/css/complete-guide-grid/
○ Responsive Design: https://www.youtube.com/watch?v=na-X_SM8vg0
○ CSS Animation in 100 Seconds: https://www.youtube.com/watch?v=HZHHBwzmJLk

● Package managers
○ What is NPM: https://www.youtube.com/watch?v=s70-Vsud9Vk
○ NPM vs Yarn: https://www.youtube.com/watch?v=0DGClZD5LEM
