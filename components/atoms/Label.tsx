export interface LabelProps {
    text?: string;
    htmlFor?: string;
    children?: React.ReactNode;
}
export function Label({ text, htmlFor, children }: LabelProps) {
    return (
        <label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 text-left text-2xl font-bold tracking-tight text-gray-900`}>
            {text}
            {children}
        </label>
    );
}