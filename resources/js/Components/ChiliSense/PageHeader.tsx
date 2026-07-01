type PageHeaderProps = {
    eyebrow?: string;
    title: string;
    description?: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
    return (
        <div>
            {eyebrow ? (
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="mt-2 text-3xl font-semibold text-gray-950">{title}</h2>
            {description ? (
                <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
