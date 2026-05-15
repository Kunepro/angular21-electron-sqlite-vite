export class DtoSystemInfo {
    public Arch = '';
    public Hostname = '';
    public Platform = '';
    public Release = '';

    public static deserialize(jsonString: string): DtoSystemInfo {
        return JSON.parse(jsonString) as DtoSystemInfo;
    }

    public serialize(): string {
        return JSON.stringify(this);
    }
}
