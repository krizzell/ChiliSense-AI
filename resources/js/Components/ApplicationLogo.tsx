import { SVGAttributes } from 'react';

export default function ApplicationLogo(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="ChiliSense AI"
        >
            <rect width="64" height="64" rx="14" fill="currentColor" />
            <path
                d="M34.3 13.5c6.9 2.1 11.3 8.3 10.7 15.1-.8 8.7-8.9 16.2-19.6 18.1-2.1.4-4-1.3-3.8-3.4 1.1-11 6.5-20.1 12.7-29.8Z"
                fill="white"
                opacity="0.95"
            />
            <path
                d="M36.2 14.8c-.4 5.7 1.7 10.2 7.1 13.1"
                fill="none"
                stroke="#16A34A"
                strokeLinecap="round"
                strokeWidth="3"
            />
            <path
                d="M22 42.2c6.7-1.9 12.9-6.2 18.2-13"
                fill="none"
                stroke="#16A34A"
                strokeLinecap="round"
                strokeWidth="3"
            />
            <path
                d="M17.8 20.8h7.8M21.7 16.9v7.8M46 40.5h5.7M48.9 37.7v5.7"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="3"
            />
        </svg>
    );
}
