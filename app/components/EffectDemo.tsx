'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function EffectDemo() {
    const [count, setCount] = useState(0);
    const [countLayout, setCountLayout] = useState(0);
    useEffect(() => {
        if (count > 10) {
            setCount(0);
        }
    }, [count]);

    useLayoutEffect(() => {
        if (countLayout > 10) {
            setCountLayout(0);
        }
    }, [countLayout]);

    return (
        <div className="p-4">
            <div className="mb-4">
                <h3 className="font-semibold">useEffect:</h3>
                <p>Count: {count}</p>
                <button
                    onClick={() => setCount(count + 1)}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Bấm vào đây
                </button>
            </div>

            <div className="mb-4">
                <h3 className="font-semibold">useLayoutEffect :</h3>
                <p>Count Layout: {countLayout}</p>
                <button onClick={() => setCountLayout(countLayout + 1)}
                    className="bg-blue-500 text-white px-4 py-2 rounded">
                    Bấm vào đây
                </button>
            </div>
            <p> hàm callback trong useeffect được gọi sau khi render nên sẽ có nhiễu UI, còn useLayoutEffect thì không</p>
        </div>
    );
}
