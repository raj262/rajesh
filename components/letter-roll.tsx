export function LetterRoll({ text }: { text: string }) {
  return (
    <span className="letter-roll" aria-label={text}>
      {text.split("").map((character, index) => (
        <span
          key={`${character}-${index}`}
          aria-hidden="true"
          className="letter-roll-col"
          style={{ transitionDelay: `${index * 28}ms` }}
        >
          <span className="letter-roll-stack">
            <span>{character === " " ? "\u00A0" : character}</span>
            <span>{character === " " ? "\u00A0" : character}</span>
          </span>
        </span>
      ))}
    </span>
  );
}
