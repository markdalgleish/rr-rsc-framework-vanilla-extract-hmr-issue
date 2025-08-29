import { root } from "./styles.css";

export default function ClientFirstRoute() {
  return (
    <>
      <div className={root}>
        <h1>Client-first route</h1>
        <input type="text" placeholder="Type here to test HMR" />
        <p>
          Edit the styles in 'app/routes/client-first/styles.css.ts' to test HMR
        </p>
      </div>
    </>
  );
}
