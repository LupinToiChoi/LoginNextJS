import { useReducer } from 'react';
const initialstate = 0;
const UP_ACTION = 'up';
const DOWN_ACTION = 'down';

const reducer = (state: number, action: string) => {
    switch (action) {
        case UP_ACTION:
            return state + 1;
        case DOWN_ACTION:
            return state - 1;
        default:
            throw new Error('nothing');
    }
};
export function ReducerDemo() {
    const [count, dispatch] = useReducer(reducer, initialstate);
    return (
        <>
            <div>
                <div>{count}</div>
                <button
                    onClick={() => {
                        dispatch(UP_ACTION);
                    }}
                >
                    Up
                </button>
                <button
                    onClick={() => {
                        dispatch(DOWN_ACTION);
                    }}
                >
                    Down
                </button>
            </div>
        </>
    );
}
