import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Blogs from "./pages/Blogs.jsx";
import About from "./pages/About.jsx";
import MessageForm from "./components/MessageForm.jsx";

function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <a href="/">Return to YS Tech</a>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <MessageForm />
    </>
  );
}
