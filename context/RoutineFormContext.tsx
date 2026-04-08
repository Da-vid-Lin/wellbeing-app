import { createContext, useContext, useReducer } from 'react';

// Default states of our routine form
export const initialState = {
    scheduleId: null as number | null,
    scheduleName: null as string | null,
};

// Stores schedule information inside a dictionary
export const ROUTINE = {
    SET_SCHEDULE: 'SET_SCHEDULE',
    RESET: 'RESET',
};

// Allows us to change the state of the schedule info
export function routineReducer(state: typeof initialState, action: { type: string; payload?: any }) {
    if (action.type === ROUTINE.SET_SCHEDULE) {
        return { ...state, scheduleId: action.payload.id, scheduleName: action.payload.name };
    }
    if (action.type === ROUTINE.RESET) {
        return initialState;
    }
    return state;
}

// Functions to allow us to run e.g. setUnits(dispatch, 'imperial')
// Rather than having to write dispatch({type: 'SET_UNITS',payload: 'imperial'})
// Makes re-using these much easier to type 

export function setSchedule(dispatch: any, id: number, name: string) {
    dispatch({ type: ROUTINE.SET_SCHEDULE, payload: { id, name } });
}

export function resetSchedule(dispatch: any) {
    dispatch({ type: ROUTINE.RESET });
}


// Creates a global shared storage for all the weather locations 
const RoutineFormContext = createContext<any>(null);

// Makes the locations available to all "children" wrapped around the <RoutineFormContext> tag
export function RoutineFormProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(routineReducer, initialState);
    return (
        <RoutineFormContext.Provider value={{ state, dispatch }}>
            {children}
        </RoutineFormContext.Provider>
    );
}

// Allows different components to access / use the locations
export function useRoutineForm() {
    const ctx = useContext(RoutineFormContext);
    if (!ctx) throw new Error('useRoutineForm must be used inside RoutineFormProvider');
    return ctx;
}