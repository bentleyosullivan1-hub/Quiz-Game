import tkinter as tk
from tkinter import font
import os
import socket
import logging
import random
from logging.handlers import RotatingFileHandler

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(SCRIPT_DIR)

logger = logging.getLogger("QuizGame")
logger.setLevel(logging.DEBUG)

log_file = "quiz_game.log"

handler = RotatingFileHandler(log_file, maxBytes=1_000_000, backupCount=3)
handler.setLevel(logging.DEBUG)

formatter = logging.Formatter("%(asctime)s - %(levelname)s - %(message)s")
handler.setFormatter(formatter)

logger.addHandler(handler)

console = logging.StreamHandler()
console.setFormatter(formatter)
logger.addHandler(console)

logger.info("Quiz Game started")
logger.info(f"Working directory: {os.getcwd()}")

def load_questions(filename):
    logger.info(f"Loading questions from: {filename}")
    questions = []

    try:
        with open(filename, "r") as file:
            for line in file:
                line = line.strip()
                if "," not in line:
                    logger.warning(f"Skipped malformed line in {filename}: {line}")
                    continue
                q, a = line.split(",", 1)
                questions.append((q, a))

        logger.info(f"Loaded {len(questions)} questions from {filename}")
        return questions

    except FileNotFoundError:
        logger.error(f"File not found: {filename}", exc_info=True)
        raise

    except Exception as e:
        logger.error(f"Unexpected error loading {filename}: {e}", exc_info=True)
        raise


def start_quiz(category):
    global questions, current_q, score, all_answers

    logger.info(f"Starting quiz for category: {category}")

    file_map = {
        "Simple Math": "simple_math.txt",
        "Advanced Math": "advanced_math.txt",
        "English": "english.txt",
        "Simple Science": "simple_science.txt",
        "General Knowledge": "general_knowledge.txt"
    }

    filename = file_map[category]
    questions = load_questions(filename)
    

    all_answers = [q[1].strip() for q in questions]

    current_q = 0
    score = 0

    for widget in root.winfo_children():
        widget.destroy()

    build_quiz_ui()


def get_answer_options():

    global current_q, questions, all_answers
    
    correct_answer = questions[current_q][1].strip()
    wrong_answers = [a for a in all_answers if a.lower() != correct_answer.lower()]
    
 
    selected_wrong = random.sample(wrong_answers, min(3, len(wrong_answers)))
    
    options = [correct_answer] + selected_wrong
    random.shuffle(options)
    
    return options, correct_answer

def build_quiz_ui():
    global question_label, submit_button, result_label, answer_buttons

    frame = tk.Frame(root, bg="#f0f4ff", padx=20, pady=20)
    frame.pack(expand=True, fill=tk.BOTH)

    question_label = tk.Label(
        frame,
        text=questions[current_q][0],
        font=("Arial", 18, "bold"),
        bg="#f0f4ff",
        wraplength=400
    )
    question_label.pack(pady=10)
    
    result_label = tk.Label(frame, text="", font=("Arial", 14), bg="#f0f4ff")
    result_label.pack(pady=10)
    

    options, _ = get_answer_options()
    answer_buttons = []
    
    button_frame = tk.Frame(frame, bg="#f0f4ff")
    button_frame.pack(pady=20)
    
    for i, option in enumerate(options):
        btn = tk.Button(
            button_frame,
            text=f"{chr(65+i)}: {option}",
            font=("Arial", 14),
            width=25,
            bg="#4CAF50",
            fg="white",
            activebackground="#45a049",
            command=lambda opt=option: submit_answer(opt),
            wraplength=200,
            justify="left"
        )
        btn.pack(pady=8)
        answer_buttons.append(btn)


def submit_answer(selected_answer):
    global current_q, score

    correct_answer = questions[current_q][1].strip()

    logger.info(f"Q{current_q+1}: User selected '{selected_answer}', correct answer is '{correct_answer}'")

    # Disable all buttons after answer is submitted
    for btn in answer_buttons:
        btn.config(state="disabled")

    if selected_answer.lower() == correct_answer.lower():
        result_label.config(text="Correct!", fg="green")
        score += 1
        logger.info("Answer: Correct")
    else:
        result_label.config(text=f"Incorrect! Correct answer: {correct_answer}", fg="red")
        logger.info("Answer: Incorrect")

    current_q += 1

    # Schedule next question or show final score
    root.after(2000, next_question)

def next_question():
    global current_q
    
    if current_q < len(questions):
        for widget in root.winfo_children():
            widget.destroy()
        build_quiz_ui()
    else:
        final_msg = f"Final Score: {score}/{len(questions)}"
        for widget in root.winfo_children():
            widget.destroy()
        
        result_frame = tk.Frame(root, bg="#f0f4ff", padx=20, pady=20)
        result_frame.pack(expand=True)
        
        score_label = tk.Label(
            result_frame,
            text=final_msg,
            font=("Arial", 24, "bold"),
            bg="#f0f4ff"
        )
        score_label.pack(pady=20)
        
        logger.info(final_msg)
        show_restart_button()


def show_restart_button():
    restart_btn = tk.Button(
        root,
        text="Return To Menu",
        font=("Arial", 16, "bold"),
        bg="#2196F3",
        fg="white",
        activebackground="#1976D2",
        width=12,
        command=restart_game
    )
    restart_btn.pack(pady=20)

def restart_game():
    logger.info("Returning to main menu")
    for widget in root.winfo_children():
        widget.destroy()
    build_menu()


root = tk.Tk()
root.title("Quiz Game")
root.geometry("500x500")
root.configure(bg="#e3eaff")

def build_menu():
    title = tk.Label(
        root,
        text="Choose a Category",
        font=("Arial", 24, "bold"),
        bg="#e3eaff",
        pady=20
    )
    title.pack()

    categories = ["Simple Math", "Advanced Math", "English", "Simple Science", "General Knowledge"]

    for cat in categories:
        btn = tk.Button(
            root,
            text=cat,
            font=("Arial", 16),
            width=20,
            bg="#6a8cff",
            fg="white",
            activebackground="#5a7be0",
            command=lambda c=cat: start_quiz(c)
        )
        btn.pack(pady=8)

build_menu()
root.mainloop()