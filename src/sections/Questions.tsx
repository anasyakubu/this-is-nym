import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { questions } from "../content";

export default function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="questions wrap">
      <div>
        <h2>Questions people ask first</h2>
        <p>Something else on your mind? Ask it when you write to us.</p>
      </div>
      <ul>
        {questions.map((item, i) => (
          <li key={item.q} data-open={open === i}>
            <h3>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`answer-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {item.q}
                <span aria-hidden="true"><FiPlus /></span>
              </button>
            </h3>
            <div className="answer" id={`answer-${i}`}>
              <div><p>{item.a}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
