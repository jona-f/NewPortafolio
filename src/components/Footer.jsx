const Footer = () => {
    return (
        <footer className="bg-black/90 text-gray-300 py-8">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
                <p className="text-sm md:text-base select-none">
                    &copy; {new Date().getFullYear()} Jonathan E. Fajardo. Todos los derechos reservados.
                </p>
                <div className="mt-4 md:mt-0 flex gap-6 text-indigo-400 text-lg">
                    <a href="https://www.linkedin.com/in/jona-fajardo/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">LinkedIn</a>
                    <a href="https://github.com/jona-f" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
