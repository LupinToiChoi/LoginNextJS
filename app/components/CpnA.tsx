'use client';

import { useContext } from "react";
import CpnB from "./CpnB";
import { createContext, useState } from 'react';

interface DemoContextType {
    demo: number;
    setDemo: (value: number) => void;
}

export const DemoContext = createContext<DemoContextType>({
    demo: 0,
    setDemo: () => { }
});

function CpnA() {
    const [demo, setDemo] = useState(1);


    const contextValue = {
        demo,
        setDemo
    };

    return (
        <DemoContext.Provider value={contextValue}>
            <div >
                <h2>CpnA</h2>
                <p>Current demo: {demo}</p>
                <button style={{ border: '1px solid black', borderRadius: '5px', padding: '5px 10px' }}
                    onClick={() => setDemo(demo + 1)}
                >
                    Gtri A nhận từ D
                </button>
                <CpnB />
            </div>
        </DemoContext.Provider>
    );
}
export default CpnA;