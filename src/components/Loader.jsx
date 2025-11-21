// Loader.jsx
import React from "react";

const Loader = () => {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Trigger loader on every navigation
        setLoading(true);

        const timer = setTimeout(() => {
            setLoading(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 50); // ⏳ just 3–5 ms

        return () => clearTimeout(timer);
    }, [location]);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#0E0B16] z-50">
            <div className="w-16 h-16 border-4 border-[#9D4EDD] border-t-[#FFB347] rounded-full animate-spin"></div>
        </div>
    );
};

export default Loader;
