import { useState, useEffect, useRef } from "react";
import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import list from "./data/data";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const [mode, setMode] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("dark", mode);
  }, [mode]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filteredQuestions = list.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.question.toLowerCase().includes(search.toLowerCase()),
  );

  const groupedQuestions = filteredQuestions.reduce((groups, item) => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }

    groups[item.category].push(item);

    return groups;
  }, {});

  const [showAnswer, setShowAnswer] = useState(null);
  const [favQuestions, setFavQuestions] = useState([]);
  const toggleFav = (id) => {
    setFavQuestions((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };
  return (
    <div className="App">
      <header>
        <button className="btn" onClick={() => setMode(!mode)}>
          {mode ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
        </button>
        <h2>Questions List</h2>
      </header>

      <main>
        <div className="filter">
          <div
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <button
              onClick={() => {
                setCategory("All");
                inputRef.current.focus();
              }}
            >
              All
            </button>
            <button
              onClick={() => {
                setCategory("JavaScript");
                inputRef.current.focus();
              }}
            >
              JavaScript
            </button>
            <button
              onClick={() => {
                setCategory("CSS");
                inputRef.current.focus();
              }}
            >
              CSS
            </button>
            <button
              onClick={() => {
                setCategory("React JS");
                inputRef.current.focus();
              }}
            >
              React
            </button>
          </div>

          <input
            type="text"
            placeholder="First, select the category, then search for the question...."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            ref={inputRef}
          />
        </div>

        {Object.entries(groupedQuestions).map(([category, list]) => (
          <div key={category}>
            <h3 className="category">{category}</h3>

            {list.map((item, index) => (
              <div key={item.id}>
                <div className="question">
                  <p>
                    <span style={{ fontWeight: "bold" }}>{index + 1}. </span>
                    {item.question}
                  </p>

                  <div style={{ display: "flex", alignItems: "center" }}>
                    <button
                      onClick={() =>
                        setShowAnswer(showAnswer === item.id ? null : item.id)
                      }
                    >
                      {showAnswer === item.id ? "Hide answer" : "Show answer"}
                    </button>
                    <button className="btn" onClick={() => toggleFav(item.id)}>
                      {favQuestions.includes(item.id) ? (
                        <FaHeart
                          style={{ color: mode ? "#cceeff" : "#0f1d24" }}
                        />
                      ) : (
                        <FaRegHeart />
                      )}
                    </button>
                  </div>
                </div>
                {showAnswer === item.id && <p>{item.answer}</p>}
              </div>
            ))}
          </div>
        ))}
      </main>
      <footer>
        <p>
          All rights reserved &copy; {new Date().getFullYear()} ~ Developed by:
          Aya AbuShgair
        </p>
      </footer>
    </div>
  );
}

export default App;
