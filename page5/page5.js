const correctAnswers = {
    q1: "B",
    q2: "C",
    q3: "D",
    q4: "A",
    q5: "C",
    q6: "B",
    q7: "D",
    q8: "A",
    q9: "B",
    q10: "C"
};

const answerText = [
    "1. HTML stands for Hyper Text Markup Language.",
    "2. CSS is used to style web pages.",
    "3. The <a> tag creates a link in HTML.",
    "4. The color property changes text color.",
    "5. The # symbol selects an ID in CSS.",
    "6. JavaScript makes web pages interactive.",
    "7. The let keyword declares a variable.",
    "8. The <img> tag displays an image.",
    "9. The font-size property changes text size.",
    "10. console.log() displays a message in the console."
];

document.getElementById("quiz-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;

    for (let question in correctAnswers) {
        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === correctAnswers[question]) {
            score++;
        }
    }

    document.getElementById("result").innerHTML = `
        <h2>Your score: ${score} / 10</h2>
        <p>Here are the correct answers:</p>
        <ol>
            ${answerText.map(answer => `<li>${answer}</li>`).join("")}
        </ol>
    `;
});