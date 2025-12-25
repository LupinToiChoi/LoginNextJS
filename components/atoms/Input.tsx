export interface InputProps {
    id: string;
    name: string;
    type: 'text';
    autoComplete?: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required: boolean;
    label?: string;
    backgroundColor?: string;
}
const types: Record<InputProps['type'], React.CSSProperties> = {
    text: {
        color: '#333',
        border: '1px solid #ddd',
        padding: '8px 16px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
        width: '100%',
        justifyContent: 'center',
        backgroundColor: '#a69f9fff',
    },
};
export function Input({
    id,
    name,
    type,
    autoComplete,
    value = '',
    onChange,
    required = false,
    label
}: InputProps
) {
    return (
        <input
            type={type}
            id={id}
            name={name}
            autoComplete={autoComplete}
            value={value}
            onChange={onChange}
            required={required}
            aria-label={label}
            style={types[type]}
        />
    );
}
