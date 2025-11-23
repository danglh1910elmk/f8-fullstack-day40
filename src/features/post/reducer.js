import { SET_ITEMS } from "./consts";

const initState = {
    items: [],
};

export default function reducer(state = initState, action) {
    switch (action.type) {
        case SET_ITEMS:
            return { ...state, items: action.payload };
        default:
            return state;
    }
}
