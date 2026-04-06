// Class that stores all the well being resources and book marks

export default class Advice {
    private name: string;
    private description: string;
    private link: string;
    private static allBookmarked: Advice[];
    private static allAdvices: Advice[];
    private bookmarked: boolean;

    public constructor(name: string, description: string, link: string) {
        this.name = name;
        this.description = description;
        this.link = link;
        Advice.allBookmarked = [];
        Advice.allAdvices = [];
        this.bookmarked = false;
    }

    // Methods
    public getName(): string { 
        return this.name; 
    }

    public getDescription(): string { 
        return this.description; 
    }

    public getLink(): string { 
        return this.link; 
    }

    public bookmark(): void {
        // Need to finish
        this.bookmarked = true;
    }

    public unbookmark(): void {
        // Need to finish
        this.bookmarked = false;
    }

    static getAllBookmarked(): Advice[] { 
        return this.allBookmarked; 
    }

    static getAllAdvices(): Advice[] { 
        return this.allAdvices; 
    }

}