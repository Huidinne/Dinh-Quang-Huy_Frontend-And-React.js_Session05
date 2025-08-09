class Vehicle1 {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo(): void {
        console.log(`Tên: ${this.name}, Năm sản xuất: ${this.year}, Hãng xe: ${this.company}`);
    }
}

const vehicle1 = new Vehicle1("car1", 2020, "bla");
const vehicle2 = new Vehicle1("car2", 2023, "blaaa");

vehicle1.printInfo();
vehicle2.printInfo();
