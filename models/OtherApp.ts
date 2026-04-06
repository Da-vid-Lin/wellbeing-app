// Class that represents the external apps that our wellbeing app will block for x time

export default class OtherApp {
    private name: string;
    private blockDuration: number;
    private static apps: OtherApp[];

    public constructor(name: string, blockDuration: number) {
        this.name = name;
        this.blockDuration = blockDuration;
        OtherApp.apps = [];
    }

    // Methods 
    public getName(): string { 
        return this.name; 
    }

    public getBlockDuration(): number { 
        return this.blockDuration; 
    }

    public beginBlockAccess(): void {
        // Need to finish
    }

    static getAllOtherApps(): OtherApp[] { 
        return this.apps; 
    }

    static addOtherApp(name: string, blockDuration: number): OtherApp { 
        // Need to finish
        return undefined!; 
    }
}