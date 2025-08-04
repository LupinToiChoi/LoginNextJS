import { useContext } from "react";
import { DemoContext } from "./CpnA";
import CpnD from "./CpnD";
function CpnC() {
    const context = useContext(DemoContext);
    return (
        <div>
            <h2>CpnC </h2>
            <CpnD />
        </div>
    );
}
export default CpnC;