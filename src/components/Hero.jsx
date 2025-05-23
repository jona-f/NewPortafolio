import { FaLinkedin, FaGithub } from "react-icons/fa";

const Hero = () => {
    return (
        <>
            {/* Texto */}
            <div className="md:w-1/2 text-center md:text-left mt-8 space-y-8 max-w-xl animate-fadeUp">
                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
                    Hola, soy{" "}
                    <span className="text-indigo-600 underline decoration-indigo-400 decoration-4">
                        Jonathan Fajardo
                    </span>
                </h1>
                <p className="text-2xl font-semibold text-indigo-600">
                    Front-End Developer
                </p>

                {/* Botones */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <a
                        href="https://www.linkedin.com/in/jona-fajardo/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-7 rounded-lg shadow-md transition duration-300 font-semibold animate-fadeUp"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <FaLinkedin className="text-xl" />
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/jona-f"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white py-3 px-7 rounded-lg shadow-md transition duration-300 font-semibold animate-fadeUp"
                        style={{ animationDelay: "0.5s" }}
                    >
                        <FaGithub className="text-xl" />
                        GitHub
                    </a>
                </div>
            </div>

            {/* Imagen o ilustración */}
            <div
                className="md:w-1/2 mt-16 md:mt-0 flex justify-center animate-fadeUp"
                style={{ animationDelay: "0.7s" }}
            >
                <img
                    src="https://jona-f.github.io/Portfolio/img/perfil.jpg"
                    alt="Jonathan Fajardo"
                    className="rounded-full w-72 h-72 object-cover shadow-2xl border-8 border-indigo-100"
                />
            </div>
        </>
    );
};

export default Hero;

