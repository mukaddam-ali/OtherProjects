import clsx from "clsx";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    fullWidth?: boolean;
    id?: string;
}

export default function Section({ children, className, fullWidth = false, id }: SectionProps) {
    return (
        <section
            id={id}
            className={clsx(
                "py-20 md:py-32",
                className
            )}
        >
            <div className={clsx(
                "mx-auto px-6 lg:px-12",
                fullWidth ? "max-w-none px-0" : "max-w-7xl"
            )}>
                {children}
            </div>
        </section>
    );
}
