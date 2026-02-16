export class Departament{
    constructor(
        public readonly id: number,
        public readonly idCountry: number,
        public readonly name: string,
        public readonly countryName: string,
        public readonly isoCode: string,
        public readonly state: boolean,
        public readonly stateName: string,
    ){}
}