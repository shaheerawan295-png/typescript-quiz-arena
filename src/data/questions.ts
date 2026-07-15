import { Question } from "../types/types";
export const QuizQuestion : Question[]=[
     {
    id: 1,
    question: "What is Typescript?",
    options: [
      "A completely new programming language",
      "A superset of JavaScript",
      "A CSS framework",
      "A database management system"
    ],
    correctAnswer: "A superset of JavaScript"
  },
  {
    id: 2,
    question: "For state update in React which hook is used ?",
    options: ["useEffect", "useReducer", "useState", "useMemo"],
    correctAnswer: "useState"
  },
  {
    id: 3,
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Home Tool Markup Language"
    ],
    correctAnswer: "Hyper Text Markup Language"
  },
  {
    id: 4,
    question: "Which CSS property is used to change the text color of an element?",
    options: ["text-color", "font-color", "color", "text-style"],
    correctAnswer: "color"
  },
  {
    id: 5,
    question: "What is the default value of the 'position' property in CSS?",
    options: ["relative", "fixed", "absolute", "static"],
    correctAnswer: "static"
  },
  {
    id: 6,
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<css>", "<style>", "<script>", "<link>"],
    correctAnswer: "<style>"
  },
  {
    id: 7,
    question: "In JavaScript, which keyword(s) are used to declare a block-scoped variable?",
    options: ["var", "let", "const", "Both let and const"],
    correctAnswer: "Both let and const"
  },
  {
    id: 8,
    question: "What does the '===' operator check in JavaScript?",
    options: [
      "Value equality only",
      "Value and type equality",
      "Type equality only",
      "Reference equality only"
    ],
    correctAnswer: "Value and type equality"
  },
  {
    id: 9,
    question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"],
    correctAnswer: "JSON.parse()"
  },
  {
    id: 10,
    question: "What is the Virtual DOM in React?",
    options: [
      "A direct copy of the real DOM stored on the server",
      "A lightweight in-memory representation of the real DOM",
      "A browser extension for debugging",
      "A CSS rendering engine"
    ],
    correctAnswer: "A lightweight in-memory representation of the real DOM"
  },
  {
    id: 11,
    question: "Which CSS layout model is best suited for one-dimensional layouts (rows or columns)?",
    options: ["CSS Grid", "Flexbox", "Float", "Table"],
    correctAnswer: "Flexbox"
  },
  {
    id: 12,
    question: "Which hook is used to perform side effects in a React functional component?",
    options: ["useState", "useEffect", "useContext", "useRef"],
    correctAnswer: "useEffect"
  },
  {
    id: 13,
    question: "In TypeScript, which utility type makes all properties of an interface optional?",
    options: ["Required<T>", "Readonly<T>", "Partial<T>", "Pick<T>"],
    correctAnswer: "Partial<T>"
  },
  {
    id: 14,
    question: "What is the purpose of the 'key' prop when rendering a list in React?",
    options: [
      "To style list items uniquely",
      "To help React identify which items changed, added, or removed",
      "To sort the list automatically",
      "To make the list scrollable"
    ],
    correctAnswer: "To help React identify which items changed, added, or removed"
  },
  {
    id: 15,
    question: "Which CSS unit is relative to the font-size of the root element?",
    options: ["em", "rem", "vh", "px"],
    correctAnswer: "rem"
  },
  {
    id: 16,
    question: "What does the 'async' keyword do when added to a JavaScript function?",
    options: [
      "Makes the function run in a separate thread",
      "Makes the function return a Promise",
      "Makes the function run synchronously",
      "Prevents the function from being called"
    ],
    correctAnswer: "Makes the function return a Promise"
  },
  {
    id: 17,
    question: "Which HTTP method is typically used to update an existing resource entirely?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correctAnswer: "PUT"
  },
  {
    id: 18,
    question: "In CSS, what does 'box-sizing: border-box' do?",
    options: [
      "Includes padding and border in the element's total width and height",
      "Removes the border from an element",
      "Adds extra margin around the box",
      "Makes the box responsive automatically"
    ],
    correctAnswer: "Includes padding and border in the element's total width and height"
  },
  {
    id: 19,
    question: "Which method is used to add a new element at the end of a JavaScript array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()"
  },
  {
    id: 20,
    question: "What is the primary purpose of Webpack in a frontend project?",
    options: [
      "To style web pages",
      "To bundle JavaScript modules and assets",
      "To manage database connections",
      "To write unit tests"
    ],
    correctAnswer: "To bundle JavaScript modules and assets"
  },
  {
    id: 21,
    question: "Which React hook is used to memoize an expensive computed value?",
    options: ["useCallback", "useMemo", "useRef", "useLayoutEffect"],
    correctAnswer: "useMemo"
  },
  {
    id: 22,
    question: "In TypeScript, what is the correct way to define a union type for a variable that can be a string or a number?",
    options: [
      "let x: string & number;",
      "let x: string | number;",
      "let x: string, number;",
      "let x: [string, number];"
    ],
    correctAnswer: "let x: string | number;"
  },
  {
    id: 23,
    question: "Which CSS pseudo-class targets an element when the mouse pointer is over it?",
    options: [":focus", ":active", ":hover", ":visited"],
    correctAnswer: ":hover"
  },
  {
    id: 24,
    question: "What does the 'defer' attribute do when added to a <script> tag?",
    options: [
      "Loads and executes the script immediately, blocking HTML parsing",
      "Downloads the script asynchronously but executes it after HTML parsing completes",
      "Prevents the script from ever loading",
      "Runs the script only on user interaction"
    ],
    correctAnswer: "Downloads the script asynchronously but executes it after HTML parsing completes"
  },
  {
    id: 25,
    question: "In React, what is the correct way to pass data from a parent component to a child component?",
    options: ["State", "Props", "Context only", "Refs"],
    correctAnswer: "Props"
  }

];

