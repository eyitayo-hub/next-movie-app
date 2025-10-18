import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "./ThemeSwitcher";
import Link from "next/link";

export const Header = () => {
    const pathname = usePathname();

    return (
        <div className="flex justify-between items-center gap-3 sm:p-8 max-w-7xl mx-auto">
            <nav className="dark:text-white bg-neutral-300 px-8 py-3 sm:rounded-full w-fit mx-auto dark:bg-slate-700">
                <ul className="flex items-center justify-center space-x-3">
                    <li>
                        <Link
                            className={pathname === "/" ? "active" : ""}
                            href="/"
                        >
                            Movies
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={pathname === "/series" ? "active" : ""}
                            href="/series"
                        >
                            TV Series
                        </Link>
                    </li>
                </ul>
            </nav>
            <ThemeSwitcher />
        </div>
    );
};
