import { Button } from "@/components/button";

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <p className="kicker">404</p>
      <h1>This page is not in the portfolio.</h1>
      <p className="muted">The case study or route may have moved.</p>
      <div>
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}
