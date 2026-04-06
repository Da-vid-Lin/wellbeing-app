// Class that creates a journal entry

export default class JournalEntry {
    private id: number;
    private title: string;
    private content: string;
    private creationTime: Date;
    private lastModified: Date;

    public constructor(id: number, title: string, content: string) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.creationTime = undefined!;
        this.lastModified = undefined!;
    }

    // Methods
    public edit(title: string, content: string): void {
        // Need to finish
    }

    public delete(): void {
        // Need to finish
    }

    public getTitle(): string { 
        return this.title; 
    }

    public getContent(): string { 
        return this.content; 
    }

    public getCreationTime(): Date { 
        return this.creationTime; 
    }

    public getLastModified(): Date { 
        return this.lastModified; 
    }
}