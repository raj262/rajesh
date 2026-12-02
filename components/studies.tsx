export function Study({ id }: { id: string }) {
  if (id === "aster") return <Aster />;
  if (id === "field") return <Field />;
  if (id === "morrow") return <Morrow />;
  return <Noma />;
}

function Noma() {
  return (
    <svg viewBox="0 0 800 640" className="h-full w-full" role="img" aria-label="Abstract study for Noma Objects">
      <rect width="800" height="640" fill="#1c3530" />
      <circle cx="292" cy="292" r="188" fill="#eadcc8" />
      <circle cx="498" cy="392" r="148" fill="#d63a28" />
      <circle cx="430" cy="230" r="86" fill="none" stroke="#f3efe6" strokeWidth="3" />
      <path d="M120 520H680" stroke="#f3efe6" strokeOpacity="0.45" strokeWidth="2" />
    </svg>
  );
}

function Aster() {
  return (
    <svg viewBox="0 0 800 640" className="h-full w-full" role="img" aria-label="Abstract study for Aster House">
      <rect width="800" height="640" fill="#141210" />
      {Array.from({ length: 7 }, (_, index) => (
        <line
          key={`v-${index}`}
          x1={120 + index * 90}
          y1="70"
          x2={120 + index * 90}
          y2="570"
          stroke="#f3efe6"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 5 }, (_, index) => (
        <line
          key={`h-${index}`}
          x1="80"
          y1={110 + index * 100}
          x2="740"
          y2={110 + index * 100}
          stroke="#f3efe6"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      ))}
      <rect x="250" y="180" width="250" height="280" fill="none" stroke="#f3efe6" strokeWidth="3" />
      <rect x="548" y="168" width="72" height="72" fill="#d63a28" />
    </svg>
  );
}

function Field() {
  return (
    <svg viewBox="0 0 800 640" className="h-full w-full" role="img" aria-label="Abstract study for Field Notes">
      <rect width="800" height="640" fill="#f7f1e6" />
      <rect x="0" y="0" width="78" height="640" fill="#d63a28" />
      {Array.from({ length: 11 }, (_, index) => (
        <line
          key={index}
          x1="118"
          y1={92 + index * 46}
          x2="740"
          y2={92 + index * 46}
          stroke="#161311"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      ))}
      <rect x="150" y="150" width="210" height="14" fill="#161311" />
      <rect x="150" y="184" width="320" height="8" fill="#161311" fillOpacity="0.45" />
    </svg>
  );
}

function Morrow() {
  return (
    <svg viewBox="0 0 800 640" className="h-full w-full" role="img" aria-label="Abstract study for Morrow Studio">
      <rect width="800" height="640" fill="#1d2b3d" />
      <polygon points="0,640 800,220 800,640" fill="#e7dcc8" />
      <path d="M150 170H250L330 360L410 170H510L370 470H290Z" fill="#f3efe6" />
      <rect x="150" y="500" width="120" height="8" fill="#d63a28" />
    </svg>
  );
}
