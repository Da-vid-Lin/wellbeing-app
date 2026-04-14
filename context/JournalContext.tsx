import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';

export const initialState = {
    password: "",
    isAuth: false
};

export const JOURNAL = {
    SET_IS_AUTH: "SET_IS_AUTH",
    SET_PASSWORD: "SET_PASSWORD"
};

// change state of journal setting
export function journalReducer(
    state: typeof initialState, 
    action: { type: string, payload?: any }
) {
    if(action.type == JOURNAL.SET_IS_AUTH) 
        return { ...state, isAuth: action.payload };
    else if(action.type == JOURNAL.SET_PASSWORD)
        return { ...state, password: action.payload };
    else
        return state;
}

// setters for each journal setting
// these will trigger a state update for the component
export function setIsAuth(
    dispatch: any, 
    isAuth: boolean
) {
    dispatch({
        type: JOURNAL.SET_IS_AUTH,
        payload: isAuth
    });
}

export function setPassword(
    dispatch: any, 
    password: string
) {
    dispatch({
        type: JOURNAL.SET_PASSWORD,
        payload: password
    });
}


const JournalContext = createContext<any>(null);

export function JournalProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(journalReducer, initialState);
    return ( 
        <JournalContext.Provider value={{ state, dispatch }}>
            {children}
        </JournalContext.Provider> 
    );
}

export function useJournalContext() {
    const ctx = useContext(JournalContext);
    if(!ctx) throw new Error("useJournalContext must be used inside JournalProvider");
    return ctx;
}