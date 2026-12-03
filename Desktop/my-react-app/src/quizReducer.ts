export type QuizState = {
  currentQuestion: number;
  score: number;
  finished: boolean;
};

export type QuizAction =
  | { type: "ANSWER"; correct: boolean }
  | { type: "NEXT_QUESTION" }
  | { type: "RESTART" };

export const TOTAL_QUESTIONS = 5;

export const initialState: QuizState = {
  currentQuestion: 0,
  score: 0,
  finished: false,
};

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "ANSWER":
      return {
        ...state,
        score: action.correct ? state.score + 1 : state.score,
      };
    case "NEXT_QUESTION": {
      const isLastQuestion = state.currentQuestion + 1 >= TOTAL_QUESTIONS;
      return {
        ...state,
        currentQuestion: isLastQuestion ? state.currentQuestion : state.currentQuestion + 1,
        finished: isLastQuestion ? true : state.finished,
      };
    }
    case "RESTART":
      return initialState;
    default: {
      const _exhaustiveCheck: never = action;
      return state;
    }
  }
}
//Quiz.tsx Code
import React, { useState } from 'react';
import { useReducer } from 'react';
import { quizReducer, initialState, TOTAL_QUESTIONS } from './quizReducer';

// سوالات درباره آموزش دختران در افغانستان
const questions = [
  {
    question: "چرا آموزش دختران در افغانستان یک موضوع مهم و حیاتی است؟",
    options: [
      "چون فقط پسران حق درس خواندن دارند.",
      "چون آموزش دختران باعث رشد اقتصادی و سلامت جامعه می‌شود.",
      "چون دختران به درس خواندن علاقه ندارند.",
      "چون فقط در شهرهای بزرگ باید درس بخوانند."
    ],
    correctAnswer: "چون آموزش دختران باعث رشد اقتصادی و سلامت جامعه می‌شود."
  },
  {
    question: "ممنوعیت تحصیل دختران در افغانستان از چه سالی شدت بیشتری گرفت؟",
    options: ["۲۰۰۱", "۲۰۱۰", "۲۰۲۱", "۲۰۲۳"],
    correctAnswer: "۲۰۲۱"
  },
  {
    question: "کدام یک از این روش‌ها برای ادامه تحصیل دختران افغان در شرایط فعلی مؤثر بوده است؟",
    options: [
      "مدارس مخفی (Secret Schools)",
      "تحصیل آنلاین و برنامه‌های تلویزیونی",
      "کمک‌های بین‌المللی و بورسیه‌ها",
      "همه موارد"
    ],
    correctAnswer: "همه موارد"
  },
  {
    question: "سازمان‌هایی مثل Code to Inspire در افغانستان چه هدفی دارند؟",
    options: [
      "آموزش خیاطی به زنان",
      "آموزش برنامه‌نویسی و مهارت‌های دیجیتال به دختران",
      "ساخت مدارس جدید",
      "توزیع کتاب‌های درسی"
    ],
    correctAnswer: "آموزش برنامه‌نویسی و مهارت‌های دیجیتال به دختران"
  },
  {
    question: "مهم‌ترین پیام برای حمایت از آموزش دختران افغان چیست؟",
    options: [
      "آن‌ها را فراموش نکنیم و به صدایشان گوش دهیم.",
      "فقط به فکر مهاجرت آن‌ها باشیم.",
      "منتظر بمانیم تا شرایط خودش بهتر شود.",
      "هیچ کاری نمی‌توان انجام داد."
    ],
    correctAnswer: "آن‌ها را فراموش نکنیم و به صدایشان گوش دهیم."
  }
];

export default function Quiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  
  // استیت برای نگه داشتن گزینه‌ای که کاربر انتخاب کرده است
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // اگر کویز تمام شده بود
  if (state.finished) {
    return (
      <div style={{ textAlign: "center", padding: "40px", fontFamily: "Tahoma, Arial", direction: "rtl" }}>
        <h1>پایان کویز! 🎉</h1>
        <h2>امتیاز شما: {state.score} از {TOTAL_QUESTIONS}</h2>
        <p style={{ color: "#64748b", marginTop: "10px" }}>هر دختری که آموزش ببیند، یک دنیا را روشن می‌کند.</p>
        <button 
          onClick={() => {
            dispatch({ type: "RESTART" });
            setSelectedOption(null);
          }}
          style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer", fontSize: "16px", backgroundColor: "#0ea5e9", color: "white", border: "none", borderRadius: "8px", fontFamily: "inherit" }}
        >
          شروع مجدد
        </button>
      </div>
    );
  }

  const currentQ = questions[state.currentQuestion];

  // تابعی برای انتخاب گزینه
  const handleAnswer = (option: string) => {
    if (selectedOption !== null) return; 

    setSelectedOption(option);
    const isCorrect = option === currentQ.correctAnswer;
    dispatch({ type: "ANSWER", correct: isCorrect });
  };

  // تابع رفتن به سوال بعدی
  const handleNext = () => {
    dispatch({ type: "NEXT_QUESTION" });
    setSelectedOption(null); 
  };
  const getButtonStyle = (option: string) => {
    if (selectedOption === null) {
      return {
        backgroundColor: "#f1f5f9",
        borderColor: "#cbd5e1",
        color: "#0f172a",
        cursor: "pointer"
      };
    }
    if (option === selectedOption) {
      if (option === currentQ.correctAnswer) {
        // اگر انتخاب کاربر درست بوده (سبز)
        return { backgroundColor: "#dcfce7", borderColor: "#22c55e", color: "#166534", cursor: "not-allowed" };
      } else {
        // اگر انتخاب کاربر غلط بوده (قرمز)
        return { backgroundColor: "#fee2e2", borderColor: "#ef4444", color: "#991b1b", cursor: "not-allowed" };
      }
    }
    if (option === currentQ.correctAnswer) {
      return { backgroundColor: "#dcfce7", borderColor: "#22c55e", color: "#166534", cursor: "not-allowed" };
    }

    return { backgroundColor: "#f8fafc", borderColor: "#e2e8f0", color: "#94a3b8", cursor: "not-allowed" };
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto", fontFamily: "Tahoma, Arial", direction: "rtl" }}>
      <h3 style={{ color: "#64748b" }}>سوال {state.currentQuestion + 1} از {TOTAL_QUESTIONS}</h3>
      <h2 style={{ color: "#0f172a", lineHeight: "1.5" }}>{currentQ.question}</h2>
      
      <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {currentQ.options.map((option, index) => {
          const btnStyle = getButtonStyle(option);
          
          return (
            <button 
              key={index}
              onClick={() => handleAnswer(option)}
              style={{ 
                padding: "12px", 
                fontSize: "16px", 
                borderRadius: "8px",
                textAlign: "right",
                fontFamily: "inherit",
                border: `2px solid ${btnStyle.borderColor}`, // حاشیه ضخیم‌تر برای دیده شدن رنگ
                transition: "all 0.3s ease", // افکت نرم برای تغییر رنگ
                ...btnStyle // اعمال رنگ‌های محاسبه شده
              }}
            >
              {option}
            </button>
          );
        })}

        <button 
          onClick={handleNext}
          disabled={selectedOption === null} // دکمه بعدی تا زمانی که جواب داده نشده غیرفعال است
          style={{ 
            padding: "12px", 
            marginTop: "20px", 
            backgroundColor: selectedOption === null ? "#94a3b8" : "#0ea5e9", 
            color: "white", 
            border: "none", 
            borderRadius: "8px", 
            cursor: selectedOption === null ? "not-allowed" : "pointer", 
            fontWeight: "bold", 
            fontSize: "16px", 
            fontFamily: "inherit",
            transition: "background-color 0.3s"
          }}
        >
          سوال بعدی
        </button>
      </div>
    </div>
  );
}