import { useContext } from "react";
import { DemoContext } from "./CpnA";
import CpnC from "./CpnC";

function CpnB() {
    const context = useContext(DemoContext);
    return (
        <div>
            <h2>CpnB</h2>
            <CpnC />
        </div>
    );
}
export default CpnB;