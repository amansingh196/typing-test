//  (actualWords / totalTimeTaken) * 60;

const typing_ground = document.querySelector('#textarea');
const btn = document.querySelector('#btn');
const score = document.querySelector('#score');
const show_sentence = document.querySelector('#showSentence');

let startTime, endTime, totalTimeTaken;
let givenSentence = "";

// Expanded sentences
const sentences = [
    "The quick brown fox jumps over the lazy dog",
    "Typing fast requires practice and focus every day",
    "Programming is not about typing fast but thinking clearly",
    "JavaScript powers the modern web with interactivity",
    "Consistency beats intensity when learning new skills",
    "Stay curious and keep exploring new opportunities",
    "Discipline is the bridge between goals and accomplishment",
    "Debugging is like being the detective in a crime movie",
    "Practice makes a man perfect and persistence makes him great",
    "Challenges are what make life interesting and overcoming them is what makes life meaningful"
];

// Calculate speed + accuracy
const calculateTypingSpeed = (time_taken) => {
    let typedText = typing_ground.value.trim();
    let typedWords = typedText === '' ? [] : typedText.split(/\s+/);
    let referenceWords = givenSentence.trim().split(/\s+/);

    let actualWords = typedWords.length;

    // Count correct words
    let correctWords = 0;
    typedWords.forEach((word, index) => {
        if (word === referenceWords[index]) correctWords++;
    });

    let accuracy = actualWords === 0 ? 0 : Math.round((correctWords / referenceWords.length) * 100);

    let typing_speed = actualWords === 0 ? 0 : Math.round((actualWords / time_taken) * 60);

    score.innerHTML = `
        ⌛ Time Taken: ${time_taken} sec <br>
        ⌨️ Words Typed: ${actualWords} <br>
        ⚡ Speed: ${typing_speed} WPM <br>
        🎯 Accuracy: ${accuracy}%
    `;
}

// End typing
const endTypingTest = () => {
    btn.innerText = "Start";

    let date = new Date();
    endTime = date.getTime();

    totalTimeTaken = (endTime - startTime) / 1000;

    calculateTypingSpeed(totalTimeTaken);

    show_sentence.innerHTML = "";
    typing_ground.value = "";
}

// Start typing
const startTyping = () => {
    let randomNumber = Math.floor(Math.random() * sentences.length);
    givenSentence = sentences[randomNumber];
    show_sentence.innerHTML = givenSentence;

    let date = new Date();
    startTime = date.getTime();

    btn.innerText = "Done";
}

// Button listener
btn.addEventListener('click', () => {
    switch (btn.innerText.toLowerCase()) {
        case "start":
            typing_ground.removeAttribute('disabled');
            typing_ground.focus();
            startTyping();
            break;

        case "done":
            typing_ground.setAttribute('disabled', 'true');
            endTypingTest();
            break;
    }
});
