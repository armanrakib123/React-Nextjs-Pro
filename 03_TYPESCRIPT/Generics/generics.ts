// FAANG Level - Advanced Generics in TypeScript

// 1. Generic Function
export function getFirstElement<T>(array: T[]): T | undefined {
    return array[0];
}

const firstNum = getFirstElement([1, 2, 3]); // Inferred as number
const firstStr = getFirstElement(["A", "B"]); // Inferred as string

// 2. Generic Interfaces for API Responses
export interface PaginatedResponse<T> {
    data: T[];
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
}

interface User {
    id: string;
    name: string;
}

// We can strongly type the response based on the entity
const fetchUsersResponse: PaginatedResponse<User> = {
    data: [{ id: "1", name: "Anis" }],
    totalCount: 100,
    currentPage: 1,
    hasNextPage: true
};

// 3. Multiple Generic Types and Constraints
// 'keyof T' creates a union of all keys of object T.
// This function takes an object and a key, and returns the value safely.
export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const settings = {
    theme: "dark",
    notifications: true,
    volume: 80
};

// Perfect autocomplete and type safety!
const theme = getProperty(settings, "theme"); // Inferred as string
const volume = getProperty(settings, "volume"); // Inferred as number
// getProperty(settings, "invalidKey"); // TypeScript Error!

// 4. Generic Classes
class DataStorage<T> {
    private data: T[] = [];

    addItem(item: T) {
        this.data.push(item);
    }

    removeItem(item: T) {
        this.data.splice(this.data.indexOf(item), 1);
    }

    getItems() {
        return [...this.data];
    }
}

const textStorage = new DataStorage<string>();
textStorage.addItem("React");
// textStorage.addItem(10); // Error

const objectStorage = new DataStorage<object>();
objectStorage.addItem({ id: 1 });
