# JS, HTML, CSS

This is a JS task where you will be building a guessing game. You will have a dictionary. the game will choose a random word from this dictionary The user will try and guess this word by entering n words and see how many tries it takes from the user to guess the random word

The Components:

1- The user will see any emoji (lets assume red X) with a length equals to the random word to indicates how long is their first word

2- a counter that shows on which try the user is (the start is 0) - the counter label is "You are on your nth guess"

3- The user will see n single textfields of length of 1 char to write in.

4- A button with label "Guess" that when the users clicks will run the logic according to the game (explained below)

5- A button with label "Play again" that is shown ONLY at the end of the game and when the users clicks the game is reset with a new random word and counter is 0

How the game will go:

lets assume we have "magnolia" as our random selected word
the user will see 8 Xs and 8 single textfield where they can format a word

- the user writes "Becursed" as the guessed word, none of the letters matches our random word so the user will see "None of the letters are correct, try again"

- The user writes "mozzetta", we have two correct letters AND in the correct place therefore the user now will see "M x x x x x x A" instead of all Xs and a message says "You guessed TWO correct letters and in their place, keep going!"

- the user writes "maiolica", , we have 4 letters that are correct and 1 letter thats in the correct place, the user now will see "M A x x x x x A" and below will see "The word has i, l, o but in different place. Keep guessing!!"

- the user writes "magnolia" and this is our random word, the user will see instead of X, the correct letters in order as M A G N O L I A and a message says "Well Done, you have guessed the word in nth guesses, Can you do better? PLAY AGAIN!" and instead of the Guess button, we will see the "Play Again" button

NOTES:
1- Use vanilla TS and es6 when writing this task.
2- Use the dictionary.txt provided to you when choosing random word.
3- Use vanilla CSS
4- You have 4 images provided for a different game that might help with the UI
