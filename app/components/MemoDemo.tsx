import { memo } from "react";

interface MemoComponentProps {
    onClick: () => void;
}

const MemoComponent = ({ onClick }: MemoComponentProps) => {
    console.log("MemoComponent chỉ render 1 lần do function không thay đổi");
    return (
        <div>
            <button
                onClick={onClick}
                className="bg-green-500 text-white px-4 py-2 rounded"
            >
                Increment Count
            </button>
        </div>
    );
};

export default memo(MemoComponent);