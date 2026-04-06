// Class that stores a collection of different routines

import Routine from "./Routine";

export default class Schedule {
    private id: number;
    private name: string;
    private marked: boolean;
    private static schedules: Schedule[];

    public constructor(id: number, name: string, routines: Routine[]) {
        this.id = id;
        this.name = name;
        this.marked = false;
        Schedule.schedules = [];
    }

    // Methods
    public edit(name: string): void {
        // Need to finish
    }

    public remove(): void {
        // Need to finish
    }

    public markFollowed(): void {
        // Need to finish
    }

    public getId(): number { 
        return this.id; 
    }

    public getName(): string { 
        return this.name; 
    }

    public getMarked(): boolean { 
        return this.marked; 
    }

    public addRoutine(name: string, description: string, start: Date, end: Date, interval: number): void {
        // Need to finish
    }

    public deleteRoutine(id: number): void {
        // Need to finish
    }

    public getRoutines(): Routine[] { 
        // Need to finish
        return undefined!; 
    }

    static getSchedules(): Schedule[] { 
        return this.schedules; 
    }

    static createSchedule(name: string, routines: Routine[]): Schedule { 
        // Need to finish
        return undefined!; 
    }

}