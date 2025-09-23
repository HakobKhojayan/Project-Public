import { Link } from "react-scroll";
import { footerMenu } from "../../datas/datas";

export default function Footer() {
  return (
    <div>
      <footer className="m-auto bg-[#F1F3FA] text-[#556987] drop-shadow-md">
        <div className="m-auto xl:px-73 lg:px-25 max-lg:px-8 max-md:px-15 max-xxss:px-5 py-4 flex flex-row justify-between items-start md:items-center">
          <ul className="flex flex-col md:flex-row gap-3 md:gap-6">
            {footerMenu.map((e) => (
              <li key={e.id}>
                <Link
                  to={e.to}
                  smooth={true}
                  spy={true}
                  duration={500}
                  offset={-60}
                  className="hover:text-[#138CA1] cursor-pointer"
                >
                  {e.li}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex gap-4 max-md:mt-25">
            <a href="https://www.facebook.com/?locale=ru_RU" target="_blank" rel="noopener noreferrer" className="hover:text-[#2C64F6]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H8.078V12h2.36V9.797c0-2.334 1.393-3.62 3.523-3.62 1.02 0 2.086.182 2.086.182v2.29h-1.176c-1.162 0-1.523.72-1.523 1.457V12h2.594l-.414 2.89h-2.18v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/hakob.khojayan/" target="_blank" rel="noopener noreferrer" className="hover:text-[#E94154]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zm0 1.5h8.5c2.347 0 4.25 1.903 4.25 4.25v8.5c0 2.347-1.903 4.25-4.25 4.25h-8.5c-2.347 0-4.25-1.903-4.25-4.25v-8.5c0-2.347 1.903-4.25 4.25-4.25zm8.75 2a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2D64BC]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8.338 17v-7H5.671v7h2.667zm-1.334-8a1.546 1.546 0 110-3.092 1.546 1.546 0 010 3.092zm4.662 8h2.667v-3.78c0-2.259 2.666-2.444 2.666 0V17h2.667v-4.333c0-4.259-4.777-4.097-6.667-2v-1.334h-2.333V17z" />
              </svg>
            </a>
            <a
              href="https://github.com/HakobKhojayan" target="_blank" rel="noopener noreferrer" className="hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.41 7.86 10.94.58.11.79-.25.79-.56v-2.18c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.56-.29-5.26-1.28-5.26-5.68 0-1.26.45-2.3 1.18-3.11-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.18a10.93 10.93 0 0 1 5.72 0c2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.85 1.18 3.11 0 4.41-2.7 5.38-5.27 5.67.41.36.77 1.09.77 2.2v3.26c0 .31.21.68.8.56A10.5 10.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
      <div className="text-center py-4 text-base/6 font-semibold text-[#8896AB]">
        © 2023 OverSea Solutions<br className="hidden max-md:block" /> All rights reserved.
      </div>
    </div>
  );
}