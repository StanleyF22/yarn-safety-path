import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">

      <h1 className="title">
        🦋 Yarn Safety Path
      </h1>

      <div className="card">

        <h2>
          Welcome
        </h2>

        <p>
          Let's build your safety path
          together.
        </p>

        <Link to="/feelings">

          <button
            className="bg-reef text-white px-6 py-3 rounded-xl"
          >
            Start
          </button>

        </Link>

      </div>

    </div>
  );
}
