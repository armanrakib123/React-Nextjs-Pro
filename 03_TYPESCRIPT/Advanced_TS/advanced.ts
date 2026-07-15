// FAANG Level - Advanced TypeScript Magic

// ==========================================
// 1. Template Literal Types (Tailwind style)
// ==========================================
type Variant = "primary" | "secondary" | "danger";
type State = "hover" | "active" | "focus";

// Combines all variants with all states perfectly
type CSSClasses = `bg-${Variant}-${State}`;

const btnClass: CSSClasses = "bg-primary-hover"; // Perfect autocomplete!

// ==========================================
// 2. Mapped Types with Key Remapping (TypeScript 4.1+)
// ==========================================
type UserData = {
    id: string;
    firstName: string;
    lastName: string;
};

// Let's create getter functions for every property automatically!
type Getters<T> = {
    // Capitalize is a built-in string utility type
    [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
};

// Resulting Type:
// {
//    getId: () => string;
//    getFirstName: () => string;
//    getLastName: () => string;
// }
type UserGetters = Getters<UserData>;

// ==========================================
// 3. Exhaustive Switch Checking (Never Type)
// ==========================================
// A common FAANG pattern to ensure you handled all cases in a switch statement

type Shape = 
    | { kind: "circle"; radius: number }
    | { kind: "square"; size: number }
    | { kind: "triangle"; base: number; height: number }; // Imagine someone adds this later

function getArea(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.size ** 2;
        case "triangle":
            return 0.5 * shape.base * shape.height;
        default:
            // If someone adds a new shape but forgets to add a case above,
            // 'shape' will NOT be of type 'never', and TypeScript will throw a compile error here!
            // This is called "Exhaustiveness checking".
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}
