import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold mb-4 text-white">404</h1>
        <p className="text-lg text-white/70 mb-6">This page does not exist.</p>
        <a href="/" className="text-cyan-300 hover:text-cyan-200 underline">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
