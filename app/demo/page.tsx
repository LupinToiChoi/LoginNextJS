'use client'

import CpnA from '../components/CpnA';
import CpnB from '../components/CpnB';
import CpnC from '../components/CpnC';
import CpnD from '../components/CpnD';



export default function DemoPage() {
    return (

        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Data Sharing Demo</h1>
            <div>
                <CpnA />
            </div>
        </div>

    );
}
