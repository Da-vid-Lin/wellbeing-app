// Class that serves as the base for all other logs entries e.g. Mood Entry & Sleep

export default class LogEntry {
    private id: number;

    public constructor(id: number) {
        this.id = id;
    }

    // Methods
    public deleteEntry(): void {
        // Need to finish
    }

    public getId(): number { 
        return this.id; 
    }
}