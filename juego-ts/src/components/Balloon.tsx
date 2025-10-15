import React from 'react';

type BalloonProps = {
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    onPop?: (id: number) => void;
};

export default function Balloon({ id, x, y, size, color, onPop }: BalloonProps) {
    const style: React.CSSProperties = {
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        cursor: 'pointer',
    };

    return <div style={style} onClick={() => onPop?.(id)} role="button" aria-label="balloon" />;
}