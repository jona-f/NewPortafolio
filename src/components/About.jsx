import { useState } from "react";

const About = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="max-w-3xl text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Sobre mí</h2>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                    Soy un profesional con tres años de experiencia en desarrollo web, con enfoque en el <span className="text-indigo-600 font-bold">front-end.</span>
                    <br />
                    Me destaco por ser <span className="text-indigo-600 font-bold">proactivo y organizado</span>, busco oportunidades para seguir creciendo como profesional 
                    y aportar mis habilidades al nuevo equipo donde pueda poner en práctica mis conocimientos y seguir aprendiendo.
                    <br />
                    Mi motivación radica en dedicarme 100% a la programación y seguir estudiando para poder ser full-stack.
                </p>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-8 px-6 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-transform duration-300 transform hover:scale-105"
                >
                    Ver Certificados
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-[90%] md:w-[70%] lg:w-[60%] transform transition-all scale-95 animate-fadeIn">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-4xl font-bold text-gray-800 mb-4">Mis Certificados</h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-500 hover:text-gray-800 text-2xl"
                            >
                                &times;
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <img src="/certificado1.png" alt="Certificado 1" className="rounded-lg shadow-md" />
                            <img src="/certificado2.png" alt="Certificado 2" className="rounded-lg shadow-md" />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default About;
