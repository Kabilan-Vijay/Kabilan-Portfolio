import "./KineticText.css";

export default function KineticText({ children }) {
  const words = String(children).split(/(\s+)/);
  let wordOrder = 0;

  return (
    <span className="kinetic-text">
      {words.map((word, index) => {
        if (!word.trim()) return word;

        const order = wordOrder++;
        const style = { "--kinetic-word-order": order };

        return (
          <span className="kinetic-word" key={`${word}-${index}`} style={style}>
            <span className="kinetic-word__base">{word}</span>
            <span className="kinetic-word__slice kinetic-word__slice--top" aria-hidden="true">{word}</span>
            <span className="kinetic-word__slice kinetic-word__slice--middle" aria-hidden="true">{word}</span>
            <span className="kinetic-word__slice kinetic-word__slice--bottom" aria-hidden="true">{word}</span>
          </span>
        );
      })}
    </span>
  );
}
