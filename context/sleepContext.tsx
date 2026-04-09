import { createContext, useContext, useReducer } from 'react';

// Default states of our sleep form
export const initialState = {
    sleepTimeGoal: null as number | null,
    wakeTimeGoal: null as number | null,
    timeThreshold: 15 as number,
};

// Stores schedule information inside a dictionary
export const SLEEP = {
    SET_SLEEP_TIME: 'SET_SLEEP_TIME',
    SET_WAKE_TIME: 'SET_SLEEP_TIME',
    SET_TIME_THRESHOLD: 'SET_SLEEP_TIME',
    RESET_TIME_THRESHOLD: 'SET_SLEEP_TIME',
};

// Allows us to change the state of the sleep info
export function sleepReducer(state: typeof initialState, action: { type: string; payload?: any }) {
    if (action.type === SLEEP.SET_SLEEP_TIME) {
        return { ...state, sleepTimeGoal: action.payload.time};
    }
    if (action.type === SLEEP.SET_WAKE_TIME) {
        return { ...state, wakeTimeGoal: action.payload.time};
    }
    if (action.type === SLEEP.SET_TIME_THRESHOLD) {
        return { ...state, timeThreshold: action.payload.time };
    }
    if (action.type === SLEEP.RESET_TIME_THRESHOLD) {
        return initialState;
    }
    return state;
}


// Functions to allow us to run e.g. setUnits(dispatch, 'imperial')
// Rather than having to write dispatch({type: 'SET_UNITS',payload: 'imperial'})
// Makes re-using these much easier to type 

export function setSleepTimeGoal(dispatch: any, time: number) {
    dispatch({ type: SLEEP.SET_SLEEP_TIME, payload: {time } });
}

export function setWakeTimeGoal(dispatch: any, time: number) {
    dispatch({ type: SLEEP.SET_WAKE_TIME, payload: {time } });
}

export function setTimeTheshold(dispatch: any, time: number) {
    dispatch({ type: SLEEP.SET_TIME_THRESHOLD, payload: {time } });
}

export function resetTheshold(dispatch: any) {
    dispatch({ type: SLEEP.RESET_TIME_THRESHOLD });
}

// Creates a global shared storage for all the sleep context
const SleepContext = createContext<any>(null);

// Makes the data available to all "children" wrapped around the <SleepContext> tag
export function SleepProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(sleepReducer, initialState);
    return (
        <SleepContext.Provider value={{ state, dispatch }}>
            {children}
        </SleepContext.Provider>
    );
}

// Allows different components to access / use the data
export function useSleepForm() {
    const ctx = useContext(SleepContext);
    if (!ctx) throw new Error('useSleepForm must be used inside SleepProvider');
    return ctx;
}