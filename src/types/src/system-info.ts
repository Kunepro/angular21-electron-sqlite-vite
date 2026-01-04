export class DtoSystemInfo {
    public Arch: string = '';
    public Hostname: string = '';
    public Platform: string = '';
    public Release: string = '';

    public static deserialize(jsonString: string): DtoSystemInfo {
        return JSON.parse(jsonString) as DtoSystemInfo;
    }

    public serialize(): string {
        return JSON.stringify(this);
    }
}
