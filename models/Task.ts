// Class that has one off activities the user wants to do

export default class Task {
    private id: number;
    private name: string;
    private description: string;
    private completionDate: Date;
    private marked: boolean;
    private static tasks: Task[];

    public constructor(id: number, name: string, description: string, completionDate: Date) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.completionDate = completionDate;
        this.marked = false;
        Task.tasks = [];
    }

    // Methods
    public edit(name: string, description: string, completionDate: Date): void {
        // Need to finish
    }

    public remove(): void {
        // Need to finish
    }

    public markComplete(): void {
        // Need to finish
    }

    public createNotification(): void {
        // Need to finish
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

    public getCompletion(): Date { 
        return this.completionDate; 
    }

    public getMarked(): boolean { 
        return this.marked; 
    }

    static getTasks(): Task[] { 
        return this.tasks; 
    }

    static createTask(name: string, description: string, completionDate: Date): Task { 
        // Need to finish
        return undefined!; 
    }
}