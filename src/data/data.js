const list = [
  {
    id: 1,
    category: "JavaScript",
    question: "What is a closure in JavaScript?",
    answer:
      "A closure is a function that remembers the variables from the scope where it was created, even after that outer function has finished running.",
  },
  {
    id: 2,
    category: "JavaScript",
    question: "What is the difference between let, const, and var?",
    answer:
      "var is function-scoped and can be redeclared and reassigned. let is block-scoped and can be reassigned. const is block-scoped and cannot be reassigned after it is declared.",
  },
  {
    id: 3,
    category: "React JS",
    question: "What is the purpose of the useState hook?",
    answer:
      "useState lets a function component store a value that can change over time. When the value is updated through its setter function, React re-renders the component to show the new value.",
  },
  {
    id: 4,
    category: "CSS",
    question: "What is the difference between Flexbox and Grid?",
    answer:
      "Flexbox lays out items in one dimension (a row or a column), while Grid lays out items in two dimensions (rows and columns at the same time).",
  },
  {
  id: 5,
  category: "React JS",
  question: "What is the difference between props and state?",
  answer:
    "Props are passed from a parent component to a child component, while state is managed inside a component and can change over time.",
},
{
  id: 6,
  category: "CSS",
  question: "What is the CSS Box Model?",
  answer:
    "The CSS Box Model describes how elements are structured. It consists of content, padding, border, and margin.",
},
{
  id: 7,
  category: "JavaScript",
  question: "What is the difference between == and === in JavaScript?",
  answer:
    "== compares two values after type conversion, while === compares both value and data type without type conversion.",
},
{
  id: 8,
  category: "React JS",
  question: "What is useEffect used for?",
  answer:
    "useEffect is a React hook used to perform side effects in function components, such as fetching data, updating the document title, or setting timers.",
},
{
  id: 9,
  category: "CSS",
  question: "What is the difference between em and rem units?",
  answer:
    "em is relative to the font size of its parent element in most cases, while rem is relative to the root HTML element's font size.",
},
];
export default list;