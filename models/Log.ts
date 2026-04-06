// Class that provides basic view/delete for all other log classes

export default class Log {
    private static instance: Log;

    private constructor() {
        Log.instance = new Log()
    }

    // Methods
    static getInstance(): Log { 
        return this.instance; 
    }

    public deleteEntry(id: number): void {
        // Need to finish
    }

    public view(): void {
        // Need to finish
    }
}