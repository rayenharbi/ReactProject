import { Link } from "react-router-dom";

const heroBackground =
  'linear-gradient(rgba(5, 8, 22, 0.55), rgba(5, 8, 22, 0.55)), url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80")';

const Hero = () => {
  return (
    <section
      className="w-full h-[80vh] flex flex-col justify-center items-center text-center px-6 mt-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: heroBackground }}
    >
      <div className="w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
          PFE Management Platform
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl">
    Manage subjects, students, and instructors with a simple and powerful dashboard.
    Improve communication and streamline academic project workflows.
  </p>

       <div className="mt-8 flex gap-4">
  {/* EXPLORE BUTTON */}
  
  <Link
    to="/subjects"
    className="
      bg-blue-600 
      text-white 
      px-9 py-4 
      rounded-xl 
      text-lg 
      font-semibold
      shadow-lg 
      shadow-blue-500/30
      transition-all 
      duration-300 
      hover:scale-105 
      hover:bg-blue-700
      hover:shadow-blue-600/50
    "
  >
    Explore Subjects
  </Link>

  {/* LOGIN BUTTON */}
  <Link
    to="/login"
    className="
      px-9 py-4
      rounded-xl
      text-lg
      font-semibold
      text-gray-200
      border
      border-gray-300/60
      bg-transparent

      shadow-md
      shadow-gray-200/10

      transition-all
      duration-300

      hover:scale-105
      hover:bg-white/10
      hover:text-white
      hover:border-white
      hover:shadow-gray-100/30
    "
  >
    Login
  </Link>
</div>


      </div>
    </section>
  );
};

export default Hero;
