import clsx from "clsx";
import Link from "next/link";

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    variant?: "primary" | "outline" | "text";
    className?: string;
    onClick?: () => void;
}

export default function Button({ children, href, variant = "primary", className, onClick }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 ease-out";

    const variants = {
        primary: "bg-accent text-white hover:bg-white hover:text-accent hover:shadow-lg",
        outline: "border-2 border-white text-white hover:bg-white hover:text-primary",
        text: "text-primary hover:text-accent underline-offset-4 hover:underline p-0",
    };

    const combinedStyles = clsx(baseStyles, variants[variant], className);

    if (href) {
        return (
            <Link href={href} className={combinedStyles}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={combinedStyles}>
            {children}
        </button>
    );
}
