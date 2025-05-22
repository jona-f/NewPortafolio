import { FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
    return (
        <section id="contacto" className="relative z-10 py-20 px-6">
            <div className="max-w-xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Contacto</h2>
                <p className="text-gray-600 mb-10 text-lg">
                    ¿Querés trabajar conmigo? ¡Contactame por correo o redes!
                </p>

                {/* Botón Mailto */}
                <a
                    href="mailto:jonafajardo32@gmail.com?subject=Consulta%20desde%20la%20web&body=Hola%2C%20me%20gustaría%20contactarme%20contigo%20para..."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-md font-semibold mb-10 transition"
                >
                    Contactarme por Email
                </a>

                {/* Otros enlaces */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="/cv-jfajardo.pdf"
                        download
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-5 rounded-md transition font-medium"
                    >
                        Descargar CV
                    </a>
                    <a
                        href="https://www.linkedin.com/in/jona-fajardo/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-md transition font-medium"
                    >
                        <FaLinkedin className="text-lg" />
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/jona-f"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-2 px-5 rounded-md transition font-medium"
                    >
                        <FaGithub className="text-lg" />
                        GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;

