const emoji = document.getElementById("emoji");
const guessBtn = document.getElementById("guess-button");
const textField = document.getElementById("text-field");
const massage = document.getElementById("massage");
const playAgainBtn = document.getElementById("play-again-button");
const counterSpan = document.getElementById("counter");
let randomWord = "";
let counter = 0;
let counterWords = [
    "first", "second", "third", "fourth", "fifth",
    "sixth", "seventh", "eight", "ninth", "tenth"
];
const readRandomWord = async () => {
    const response = await fetch("dictionary.txt");
    const data = await response.text();
    const words = data.split("\n");
    if (words.length == 0) {
        throw new Error("No words found in the file.");
    }
    return words[Math.floor(Math.random() * words.length)];
};
await readRandomWord().then(words => { randomWord = words.trim(); });
console.log(randomWord);
const insertEmoji = () => {
    emoji.innerHTML = "";
    for (let i = 0; i < randomWord.length; i++) {
        const span = document.createElement("span");
        span.textContent = "x";
        emoji.appendChild(span);
        span.classList.add("span-red");
    }
    emoji.classList.add("emoji-red");
};
const insertTextField = () => {
    textField.innerHTML = "";
    for (let i = 0; i < randomWord.length; i++) {
        const textF = document.createElement("input");
        textF.maxLength = 1;
        textF.addEventListener("input", () => {
            textF.value = textF.value.replace(/[^a-zA-Z]/g, "").toLowerCase();
        });
        textField.appendChild(textF);
        textF.classList.add("text-input");
    }
    textField.classList.add("emoji-red");
};
insertEmoji();
insertTextField();
const areAllFieldFilled = (allField) => {
    const allFill = allField.every((textField) => {
        return textField.value.trim() !== "";
    });
    if (!allFill) {
        massage.textContent = "All Text Field Should Fill";
        return false;
    }
    return true;
};
const clearAllFields = (allFields) => {
    allFields.forEach((textField) => {
        textField.value = "";
    });
};
guessBtn.addEventListener("click", (event) => {
    let correctLetters = 0;
    let correctButNotInPlace = [];
    const allFields = Array.from(document.querySelectorAll(".text-input"));
    const allSpans = Array.from(document.querySelectorAll(".span-red"));
    const guessWord = allFields.map(input => input.value).join("").toLowerCase();
    if (!areAllFieldFilled(allFields)) {
        return;
    }
    counter++;
    counterSpan.textContent = counterWords[counter - 1] ?? `${counter}th`;
    for (let i = 0; i < randomWord.length; i++) {
        if (guessWord[i] === randomWord[i]) {
            allSpans[i].textContent = randomWord[i].toUpperCase();
            correctLetters++;
        }
        else if (randomWord.includes(guessWord[i])) {
            if (!correctButNotInPlace.includes(guessWord[i]))
                correctButNotInPlace.push(guessWord[i]);
        }
    }
    if (correctLetters === 0 && correctButNotInPlace.length == 0) {
        massage.textContent = "None of the letters are correct, try again";
    }
    else if (correctButNotInPlace.length > 0) {
        massage.textContent = `The word has ${correctButNotInPlace.join(", ")} but in different place. Keep guessing!!`;
    }
    else {
        massage.textContent = `You guessed ${correctLetters} correct letters and in their place, keep going!`;
    }
    const wordInSpan = allSpans.map(text => text.textContent).join("").toLowerCase();
    if (wordInSpan == randomWord) {
        console.log(wordInSpan);
        massage.textContent = `Well Done, you have guessed the word in ${counter} guesses, Can you do better? PLAY AGAIN!`;
        playAgainBtn.style.display = "block";
        guessBtn.style.display = "none";
    }
    clearAllFields(allFields);
});
playAgainBtn.addEventListener("click", async (event) => {
    counterSpan.textContent = "0";
    counter = 0;
    massage.textContent = "";
    playAgainBtn.style.display = "none";
    guessBtn.style.display = "block";
    await readRandomWord().then(words => {
        randomWord = words.trim();
    });
    console.log(randomWord);
    insertEmoji();
    insertTextField();
});
export {};
//# sourceMappingURL=index.js.map