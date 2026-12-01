import { Link, Route, Routes } from "react-router-dom";
import { APP_NAME, WEB_ROUTES } from "@repo/shared";

function HomePage() {
  return (
    <section>
      <h1>{APP_NAME} — Web</h1>
      <p>Vite + React + React Router DOM inside a Turborepo monorepo.</p>
    </section>
  );
}

function AboutPage() {
  return (
    <section>
      <h1>About {APP_NAME}</h1>
      <p>Shared constants and types come from @repo/shared.</p>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        {WEB_ROUTES.map((route) => (
          <Link key={route.path} to={route.path}>
            {route.label}
          </Link>
        ))}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  );
}
