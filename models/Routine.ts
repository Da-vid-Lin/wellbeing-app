// Class that sets all the reoccuring activites/tasks 

export default class Routine {
    private id: number;
    private name: string;
    private description: string;
    private start: Date;
    private end: Date;
    private interval: number;
    private marked: boolean;
    private static routines: Routine[];

    constructor(id: number, name: string, description: string, start: Date, end: Date, interval: number) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.start = start;
        this.end = end;
        this.interval = interval;
        this.marked = false;
        Routine.routines = [];
    }

    // Method
    public edit(name: string, description: string, start: Date, end: Date, interval: number): void {
        // Need to finish
    }

    public remove(): boolean { 
        // Need to finish
        return undefined!; 
    }

    public markComplete(): boolean { 
        // Need to finish
        return undefined!; 
    }

    public createNotification(): boolean { 
        // Need to finish
        return undefined!; 
    }

    public getId(): number { 
        return this.id; 
    }

    public getName(): string { 
        return this.name; 
    }

    public getDescription(): string { 
        return this.description; 
    }

    public getStart(): Date { 
        return this.start; 
    }

    public getEnd(): Date { 
        return this.end; 
    }

    public getInterval(): number { 
        return this.interval; 
    }

    public getMarked(): boolean { 
        return this.marked; 
    }

    static getAllRoutines(): Routine[] { 
        return this.routines; 
    }

    static createRoutine(name: string, description: string, start: Date, end: Date, interval: number): Routine { 
        // Need to finish
        return undefined!; 
    }
}