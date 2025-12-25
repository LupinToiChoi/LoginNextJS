import React from 'react';

type ButtonType = 'primary' | 'social';

interface BaseButtonProps {
    text: string;
    type?: ButtonType;
    onClick: () => void;
    iconLeft?: React.ReactNode;
}

const styles: Record<ButtonType, React.CSSProperties> = {
    primary: {
        background: '#007bff',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
        width: '100%',
        justifyContent: 'center',
    },
    social: {
        background: '#fff',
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
    },
};

const BaseButton: React.FC<BaseButtonProps> = ({
    text,
    type = 'primary',
    onClick,
    iconLeft,
}) => (
    <button style={styles[type]} onClick={onClick}>
        {iconLeft && <span>{iconLeft}</span>}
        <span>{text}</span>
    </button>
);

export default BaseButton;