
// Quiz Object

const quiz = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "CSS"
    },

    {
        question: "Which keyword declares a variable?",
        options: ["style", "function", "let", "print"],
        answer: "let"
    },

    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getClass()",
            "queryStyle()",
            "getElement()"
        ],
        answer: "getElementById()"
    },

    {
        question: "Which method opens a new window?",
        options: [
            "window.close()",
            "window.open()",
            "window.start()",
            "window.show()"
        ],
        answer: "window.open()"
    }
];

let currentQuestion = 0;
let score = 0;

// Show Question

function showQuestion() {

    let q = quiz[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    let output = "";

    q.options.forEach(function(option) {

        output += `
            <button class="option"
            onclick="checkAnswer(this, '${option}')">
            ${option}
            </button>
        `;

    });

    document.getElementById("options").innerHTML = output;

    document.getElementById("result").innerText = "";

    document.getElementById("nextBtn").disabled = true;
}

// Check Answer

function checkAnswer(button, answer) {

    let correct = quiz[currentQuestion].answer;

    if (answer === correct) {

        score++;

        document.getElementById("result").innerText =
            "Correct Answer!";

    } else {

        document.getElementById("result").innerText =
            "Wrong Answer! Correct: " + correct;

    }

    document.querySelectorAll(".option").forEach(function(btn) {
        btn.disabled = true;
    });

    document.getElementById("nextBtn").disabled = false;
}

// Next Question

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < quiz.length) {

        showQuestion();

    } else {

        finishQuiz();

    }
}

// Finish Quiz

function finishQuiz() {

    document.querySelector(".container").innerHTML = `
        <h1>Quiz Completed!</h1>

        <h2>Your Score: ${score} / ${quiz.length}</h2>

        <p>Thank You For Participating!</p>

        <button onclick="goHome()">Back To Home</button>
    `;
}

// Back To Home

function goHome() {

    if (window.opener && !window.opener.closed) {

        window.opener.focus();
        window.close();

    } else {

        window.location.href = "index.html";

    }
}

// Start Quiz

showQuestion();
