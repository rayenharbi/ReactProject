
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar, Hero, Features, Footer } from "./components";
import { Login, Register} from "./pages";

// Basic page shell to keep Navbar/Footer consistent
const PageShell = ({ children }) => (
  <div className="relative z-0  min-h-screen flex flex-col">
    <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
      <Navbar />
    </div>
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

const ComingSoon = ({ title }) => (
  <div className="flex flex-col items-center justify-center text-center text-white py-20 px-6">
    <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
    <p className="text-secondary text-lg max-w-2xl">
      {title} page is coming soon. Content will be added here.
    </p>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PageShell>
              <Hero />
              <Features />
            </PageShell>
          }
        />
        <Route
          path="/login"
          element={
            <PageShell>
              <Login />
            </PageShell>
          }
        />
        <Route
          path="/subjects"
          element={<PageShell><ComingSoon title="Subjects" /></PageShell>}
        />
        <Route
          path="/students"
          element={<PageShell><ComingSoon title="Students" /></PageShell>}
        />
        <Route
          path="/instructors"
          element={<PageShell><ComingSoon title="Instructors" /></PageShell>}
        />
        <Route
          path="/about"
          element={<PageShell><ComingSoon title="About" /></PageShell>}
        />
        <Route
          path="/register"
          element={
            <PageShell>
              <Register />
            </PageShell>
          }
        />
        <Route
          path="/forgot-password"
          element={<PageShell><ComingSoon title="Forgot Password" /></PageShell>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
