import { Link } from "react-router";
import { useTitle } from "../lib/useTitle";
import { notFoundTitle } from "../seo";

export function NotFound() {
  useTitle(notFoundTitle);
  return (
    <main className="q-container">
      <div className="q-head py-32">
        <span className="q-eyebrow">404</span>
        <h1 className="q-h1">This page isn’t here</h1>
        <p className="q-lead">It may have moved. The skills are all on the home page.</p>
        <div className="q-row">
          <Link to="/" className="q-btn q-btn--primary">
            Back to the collection
          </Link>
        </div>
      </div>
    </main>
  );
}
