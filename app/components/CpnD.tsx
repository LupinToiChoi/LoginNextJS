'use client';
import { useContext } from "react";
import { DemoContext } from "./CpnA";

function CpnD() {
    const { demo, setDemo } = useContext(DemoContext);

    return (
        <div>
            <h2>CpnD</h2>
            <p>Demo value in D: {demo}</p>
            <button style={{ border: '1px solid black', borderRadius: '5px', padding: '5px 10px' }}
                onClick={() => setDemo(demo + 1)}
            >
                Đổi gtri ở D
            </button>
        </div>
    );
}
export default CpnD;