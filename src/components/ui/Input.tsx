import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, id, name, error, ...props }, ref) => {
        const errorClasses = "border-red-500 focus:border-red-500 focus:ring-red-500";
        const baseClasses = "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2";

        return (
            <div className="mb-4">
                <label htmlFor={id || name} className="block text-sm font-medium text-gray-700">
                    {label}
                </label>
                <input
                    id={id || name}
                    name={name}
                    ref={ref}
                    className={`${baseClasses} ${error ? errorClasses : ''}`}
                    {...props}
                />
                {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
            </div>
        );
    }
);

Input.displayName = 'Input';
export default Input;