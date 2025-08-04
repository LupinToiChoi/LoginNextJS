'use client'

import { useRef, useCallback, useState, memo } from 'react';
import MemoComponent from './MemoDemo';



export default function RefCallbackDemo() {
    const [count, setCount] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const countRef = useRef(0);

    const handleExpensiveClick = useCallback(() => {
        setCount(prev => prev + 1);
    }, []);

    const logCount = () => {
        console.log(`Click ${++countRef.current} lần`);
        console.log(`Current input value: ${inputRef.current?.value}`);
    };

    console.log(`Parent Component render lần thứ: ${count}`);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">useRef & useCallback </h2>

            <div className="mb-4">
                <h3 className="font-semibold">useRef :</h3>
                <div className="space-y-2">
                    <input
                        ref={inputRef}
                        type="text"
                        className="border p-2 rounded"
                    />
                    <div className="space-x-2">
                        <button
                            onClick={logCount}
                            className="bg-purple-500 text-white px-4 py-2 rounded"
                        >
                            Bấm vào đây
                        </button>
                    </div>
                    <p >
                        Check console để thấy count thay đổi nhưng component không rerender
                    </p>
                </div>
            </div>

            <div className="mb-4">
                <h3 className="font-semibold">useCallback Demo:</h3>
                <div className="space-y-4">
                    <div>
                        <p>Count: {count}</p>
                        <MemoComponent
                            onClick={handleExpensiveClick}
                        />
                        <p className="text-sm text-gray-600">
                            MemoComponent không re-render khi count thay đổi vì callback không thay đổi
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
