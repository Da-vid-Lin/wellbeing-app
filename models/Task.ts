// Class that has one off activities the user wants to do

export default class Task {
    private id: number;
    private name: string;
    private description: string;
    private completionDate: Date;
    private marked: boolean;
    private static nextId: number = 0;
    private static tasks: Task[] = [];

    public constructor(id: number, name: string, description: string, completionDate: Date) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.completionDate = completionDate;
        this.marked = false;
    }

    // Methods
    public edit(name: string, description: string, completionDate: Date): void {
        this.name = name;
        this.description = description;
        this.completionDate = completionDate;
        return;
    }

    public remove(): void {
        Task.tasks = Task.tasks.filter(task => task != this);
        return;
    }

    public markComplete(): void {
        this.marked = true;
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

    static incrementNextId() : void {
        Task.nextId+=1;
        return;
    }

    static createTask(name: string, description: string, completionDate: Date): Task { 
        // Creates and returns a new task object, increments 
        const task = new Task(Task.nextId, name, description, completionDate)
        Task.tasks.push(task); // add to task array
        Task.incrementNextId();
        return task;
    }
}
