import { root } from "./styles.css";

export function ClientComponent() {
  return (
    <div className={root}>
      <h1>Server-first route with client component</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>
        Edit the styles in
        'app/routes/server-first-with-client-component/styles.css.ts' to test
        HMR
      </p>
      <p>This paragraph was rendered by the client component</p>
    </div>
  );
}
