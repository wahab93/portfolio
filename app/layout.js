import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-outfit",
});
const ovo = Ovo({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-ovo",
});

export const metadata = {
    title: "Abdulwahab Portfolio",
    description: "Frontend-Engineer with 5 years of professional experience: 2+ years specializing in React.js, Next.js, and TypeScript, and 3 years in web design and UI development using HTML, CSS, Bootstrap, and Tailwind CSS. Skilled in building responsive, high-performance web applications, managing state with Redux/Context API, integrating REST/Graph QL APIs, and delivering polished, user-centric interfaces. Experienced in testing (Jest, Playwright), collaborating with cross-functional teams, and working in Docker-based workflows.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="font-Outfit leading-8 dark:bg-darkTheme dark:text-white">
                {children}
            </body>
        </html>
    );
}