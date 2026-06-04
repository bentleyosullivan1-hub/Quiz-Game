// Quiz Questions Database
const quizData = {
    all: [
        { q: "Who is gay", a: "Torsen" },
        { q: "What is 6 + 7?", a: "13" },
        { q: "What is 12 + 5?", a: "17" },
        { q: "What is 25 + 14?", a: "39" },
        { q: "What is 9 + 8?", a: "17" },
        { q: "What is 30 + 20?", a: "50" },
        { q: "What is 15 - 7?", a: "8" },
        { q: "What is 22 - 9?", a: "13" },
        { q: "What is 40 - 18?", a: "22" },
        { q: "What is 13 - 6?", a: "7" },
        { q: "What is 50 - 25?", a: "25" },
        { q: "What is 3 x 4?", a: "12" },
        { q: "What is 6 x 5?", a: "30" },
        { q: "What is 7 x 2?", a: "14" },
        { q: "What is 9 x 3?", a: "27" },
        { q: "What is 4 x 8?", a: "32" },
        { q: "What is 20 ÷ 5?", a: "4" },
        { q: "What is 18 ÷ 3?", a: "6" },
        { q: "What is 12 ÷ 4?", a: "3" },
        { q: "What is 30 ÷ 6?", a: "5" },
        { q: "What is 16 ÷ 2?", a: "8" }
    ],
    simple_math: [
        { q: "What is 6 + 7?", a: "13" },
        { q: "What is 12 + 5?", a: "17" },
        { q: "What is 25 + 14?", a: "39" },
        { q: "What is 9 + 8?", a: "17" },
        { q: "What is 30 + 20?", a: "50" },
        { q: "What is 15 - 7?", a: "8" },
        { q: "What is 22 - 9?", a: "13" },
        { q: "What is 40 - 18?", a: "22" },
        { q: "What is 13 - 6?", a: "7" },
        { q: "What is 50 - 25?", a: "25" },
        { q: "What is 3 x 4?", a: "12" },
        { q: "What is 6 x 5?", a: "30" },
        { q: "What is 7 x 2?", a: "14" },
        { q: "What is 9 x 3?", a: "27" },
        { q: "What is 4 x 8?", a: "32" },
        { q: "What is 20 ÷ 5?", a: "4" },
        { q: "What is 18 ÷ 3?", a: "6" },
        { q: "What is 12 ÷ 4?", a: "3" },
        { q: "What is 30 ÷ 6?", a: "5" },
        { q: "What is 16 ÷ 2?", a: "8" }
    ],
    advanced_math: [
        { q: "What is the square root of 144?", a: "12" },
        { q: "What is 15 + 28?", a: "43" },
        { q: "What is 100 - 37?", a: "63" },
        { q: "What is 12 x 11?", a: "132" },
        { q: "What is 144 ÷ 12?", a: "12" }
    ],
    simple_science: [
        { q: "What is the chemical symbol for Gold?", a: "Au" },
        { q: "How many bones are in the human body?", a: "206" },
        { q: "What gas do plants absorb from the atmosphere?", a: "Carbon dioxide" },
        { q: "What is the freezing point of water?", a: "0" },
        { q: "What is the boiling point of water?", a: "100" }
    ],
    english: [
        { q: "What is a noun?", a: "A word that represents a person, place, or thing" },
        { q: "How many vowels are in the English alphabet?", a: "5" },
        { q: "What is the past tense of 'go'?", a: "went" },
        { q: "What is a synonym?", a: "A word with the same or similar meaning" },
        { q: "What is an antonym?", a: "A word with the opposite meaning" }
    ],
    general_knowledge: [
        { q: "What is the capital of France?", a: "Paris" },
        { q: "In what year did World War II end?", a: "1945" },
        { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci" },
        { q: "What is the largest planet in our solar system?", a: "Jupiter" },
        { q: "How many continents are there?", a: "7" }
    ]
};

// Function to shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Function to get questions by category
function getQuestionsByCategory(category) {
    if (quizData[category]) {
        return shuffleArray(quizData[category]);
    }
    return shuffleArray(quizData.all);
}

// Function to check answer (case-insensitive)
function checkAnswer(userAnswer, correctAnswer) {
    return userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
}
