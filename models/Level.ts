// Class that keeps track of the user's level

export default class Level {
    private static instance: Level;
    private level: number;
    private experience: number;

    private constructor() {
        this.level = 0;
        this.experience = 0;
    }

    // Methods
    static getInstance(): Level { 
        return this.instance; 
    }

    public increaseExp(amount: number): void {
        // Need to finish
    }

    private increaseLvl(): void {
        // Need to finish
    }

    public getLevel(): number { 
        return this.level;
    }

    public getExp(): number { 
        return this.experience; 
    }
}