import { ClientComponent } from "./client-component";

export function ServerComponent() {
  return (
    <>
      <ClientComponent />
      <p>This paragraph was rendered by the server-first route</p>
    </>
  );
}
