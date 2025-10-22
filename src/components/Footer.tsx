export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t py-4 px-6 flex justify-between items-center text-sm text-gray-600 flex-wrap">
      <div className="flex flex-col flex-wrap">
        <p>© {year} • Built with React + TypeScript</p>
        <p>
          Design based on:{" "}
          <a
            href="https://dribbble.com/Maxime_Frere"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Maxime Frere
          </a>
        </p>
      </div>
      <div className="flex flex-col flex-wrap">
        <a
          href="https://github.com/donikasela/hangman"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/donikasela/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Linkedin
        </a>
      </div>
    </footer>
  );
}
