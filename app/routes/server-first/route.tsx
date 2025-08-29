import { root } from "./styles.css";

export function ServerComponent() {
  return (
    <div className={root}>
      <h1>Server-first route</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>
        Edit the styles in 'app/routes/server-first/styles.css.ts' to test HMR
      </p>
    </div>
  );
}
