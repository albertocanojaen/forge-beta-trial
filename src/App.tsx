import { useState } from "react";
import { CHECKSUM } from "./checksum";

/** This is the example of the template. Replace it with your first story. */
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>forge-beta-trial</h1>
      <button type="button" onClick={() => setCount(count + 1)}>
        Count is {count}
      </button>
      <button type="button" disabled={count === 0} onClick={() => setCount(count - 1)}>
        Minus
      </button>
      <button type="button" disabled={count === 0} onClick={() => setCount(0)}>
        Reset
      </button>
      <p>
        SHA-256 of &quot;forge beta trial, second round&quot;: <code>{CHECKSUM}</code>
      </p>
    </main>
  );
}
