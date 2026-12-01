import { Link } from "react-router";
import { btnOutline, btnPrimary } from "../components/ui";

export default function NotFoundPage() {
    return (
        <main className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 py-20 text-center md:px-(--gutter)">
            <p className="font-(family-name:--font-pm) text-xs font-medium uppercase tracking-widest text-(--success)">
                Error 404
            </p>
            <h1 className="mt-2 font-(family-name:--font-f) text-[38px] font-semibold leading-[1.1] text-(--dark)">
                Page not found
            </h1>
            <p className="mt-3 max-w-110 text-sm leading-relaxed text-(--disabled)">
                The page you are looking for does not exist or may have been moved. Check the URL or return to the public portal.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link to="/" className={btnPrimary}>
                    Back to Home
                </Link>
                <Link to="/live-feed" className={btnOutline}>
                    Browse Live Feed
                </Link>
            </div>
        </main>
    );
}
