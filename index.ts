// Get DOM Elements

const questionElement = document.querySelector("#question") as HTMLElement;
const optionsElement = document.querySelector("#options") as HTMLElement;
const nextQuestionBtn = document.querySelector("#next-question") as HTMLButtonElement;
const endQuizBtn = document.querySelector("#end-quiz") as HTMLButtonElement;
const quizPart = document.querySelector("#quiz-part") as HTMLElement;
const resultPart = document.querySelector("#result-part") as HTMLElement;
const restartQuizBtn = document.querySelector("#restart") as HTMLButtonElement;
const scoreDiv = document.querySelector("#score") as HTMLElement;
const msgBox = document.querySelector("#msg") as HTMLElement;
const timeElement = document.querySelector("#timer") as HTMLElement;

// Types
interface Question {
    question: string;
    options: (string | number)[];
    correctOption?: string | number;
    answer?: string | number; // fallback
}

// Quiz State
let totalTime = 10;
let currentQuestion = 0;
let userAns: string | number | null = null;
let score = 0;
let timerInterval: ReturnType<typeof setInterval> | null = null;

// Questions
const questions: Question[] = [
    {
        question: "What is the capital of France?",
        options: ["Rome", "Paris", "Madrid", "Berlin"],
        correctOption: "Paris",
    },
    {
        question: "How many legs does a spider have?",
        options: [6, 8, 10, 4],
        correctOption: 8,
    },
    {
        question: "What planet do we live on?",
        options: ["Mars", "Earth", "Venus", "Jupitar"],
        correctOption: "Earth",
    },
    {
        question: "What color are bananas when they are ripe?",
        options: ["Orange", "Yellow", "Blue", "Red"],
        correctOption: "Yellow",
    },
    {
        question: "Which animal is known as the King of the Jungle?",
        options: ["Monkey", "Lion", "Girraf", "Cow"],
        correctOption: "Lion",
    },
    {
        question: "What is the capital of Pakistan?",
        options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
        answer: "Islamabad",
    },
    {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: "4",
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Tool Markup Language", "Hyper Text Markup Language", "Home Text Markup Language", "None"],
        answer: "Hyper Text Markup Language",
    },
];

// Helper to get correct answer
const getCorrectAnswer = (question: Question): string | number => {
    if (question.correctOption !== undefined) {
        return question.correctOption;
    }
    if (question.answer !== undefined) {
        return question.answer;
    }
    throw new Error("No correct answer defined in question.");
};

// Timer
function startTimer(): void {
    if (timerInterval) clearInterval(timerInterval);

    totalTime = 10;
    timeElement.textContent = totalTime.toString();

    timerInterval = setInterval(() => {
        totalTime--;

        if (totalTime <= 0) {
            clearInterval(timerInterval!);

            if (currentQuestion === questions.length - 1) {
                endQuiz();
            } else {
                nextQuestion();
            }
        } else {
            timeElement.textContent = totalTime.toString();
        }
    }, 1000);
}

// Display question
function showQuestion(): void {
    startTimer();

    const current = questions[currentQuestion];
    questionElement.textContent = `${currentQuestion + 1}. ${current.question}`;
    optionsElement.innerHTML = "";

    current.options.forEach((option) => {
        const optionDiv = document.createElement("div");
        optionDiv.className = "option";
        optionDiv.textContent = option.toString();

        optionDiv.addEventListener("click", () => {
            userAns = option;
            nextQuestionBtn.disabled = false;
            endQuizBtn.disabled = false;

            const allOptions = document.querySelectorAll(".option");
            allOptions.forEach(opt => opt.classList.remove("active"));

            optionDiv.classList.add("active");
        });

        optionsElement.appendChild(optionDiv);
    });
}

// Save answer
function saveAnswer(): void {
    const correct = getCorrectAnswer(questions[currentQuestion]);
    if (userAns === correct) {
        score += 20;
    }
}

// Go to next question
function nextQuestion(): void {
    saveAnswer();

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        userAns = null;
        nextQuestionBtn.disabled = true;
        showQuestion();
    }

    if (currentQuestion === questions.length - 1) {
        nextQuestionBtn.classList.add("display-none");
        endQuizBtn.classList.remove("display-none");
        endQuizBtn.disabled = true;
    }
}

// End quiz
function endQuiz(): void {
    if (timerInterval) clearInterval(timerInterval);

    saveAnswer();

    quizPart.classList.add("display-none");
    resultPart.classList.remove("display-none");

    const maxScore = questions.length * 20;
    const scorePercent = (score / maxScore) * 100;

    scoreDiv.innerHTML = `<div>Your Total Score is ${score} out of ${maxScore}</div>`;

    if (scorePercent > 50) {
        msgBox.textContent = "You are a Brilliant Student!";
        msgBox.classList.add("green");
        msgBox.classList.remove("red");
    } else {
        msgBox.textContent = "You need to improve! Retake Quiz";
        msgBox.classList.add("red");
        msgBox.classList.remove("green");
    }
}

// Restart quiz
function restartQuiz(): void {
    userAns = null;
    currentQuestion = 0;
    score = 0;

    quizPart.classList.remove("display-none");
    resultPart.classList.add("display-none");

    endQuizBtn.classList.add("display-none");
    nextQuestionBtn.classList.remove("display-none");
    nextQuestionBtn.disabled = true;

    showQuestion();
}

// Event Listeners
nextQuestionBtn.addEventListener("click", nextQuestion);
endQuizBtn.addEventListener("click", endQuiz);
restartQuizBtn.addEventListener("click", restartQuiz);

// Initialize
nextQuestionBtn.disabled = true;
endQuizBtn.classList.add("display-none"); // Ensure end button is hidden at start
showQuestion();