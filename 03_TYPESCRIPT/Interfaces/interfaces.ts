// FAANG Level - TypeScript Interfaces

// 1. Basic Interface Definition
export interface BaseEntity {
    readonly id: string;
    createdAt: Date;
    updatedAt: Date;
}

// 2. Extending Interfaces
export interface User extends BaseEntity {
    firstName: string;
    lastName: string;
    email: string;
    isActive?: boolean; // Optional property
    
    // Method signature
    getFullName(): string;
}

// 3. Implementing the Interface in an Object
const adminUser: User = {
    id: "user_123",
    createdAt: new Date(),
    updatedAt: new Date(),
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    // isActive is optional, so we can skip it
    
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
};

// adminUser.id = "456"; // Error: Cannot assign to 'id' because it is a read-only property.

// 4. Function Interfaces
interface SearchFunction {
    (query: string, limit?: number): string[];
}

const searchUsers: SearchFunction = (q, l = 10) => {
    console.log(`Searching for ${q} with limit ${l}`);
    return ["John", "Jane"];
};

// 5. Index Signatures (Dynamic Keys)
// Useful for dictionaries or objects where you don't know the exact keys beforehand
interface EnvironmentVariables {
    [key: string]: string | undefined;
}

const env: EnvironmentVariables = {
    API_URL: "https://api.example.com",
    NODE_ENV: "production",
    // DB_PORT: 5432 // Error: Type 'number' is not assignable to type 'string | undefined'
};
