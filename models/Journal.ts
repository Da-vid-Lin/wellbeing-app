// Class that stores and manages all JournalEntry

import JournalEntry from "./JournalEntry";

export default class Journal {
    private static instance: Journal;
    private static journals: JournalEntry[];
    private passwordLocked: boolean;
    private hashedPassword: string;

    private constructor() {
        Journal.journals = [];
        this.passwordLocked = false;
        this.hashedPassword = undefined!;
    }

    // Methods
    static getInstance(): Journal { 
        return this.instance; 
    }

    static getEntries(): JournalEntry[] { 
        return this.journals; 
    }

    public selectEntry(id: number): JournalEntry { 
        // Need to finish
        return undefined!; 
    }

    public createEntry(title: string, content: string): JournalEntry { 
        // Need to finish
        return undefined!; 
    }

    public changePassword(hashedPassword: string): void {
        // Need to finish
    }

    public enterPassword(attempt: string): boolean { 
        // Need to finish
        return undefined!; 
    }

    public checkPasswordLocked(): boolean { 
        // Need to finish
        return undefined!; 
    }

    public lock(password: string): void {
        // Need to finish
    }

    public unlock(password: string): void {
        // Need to finish
    }
}