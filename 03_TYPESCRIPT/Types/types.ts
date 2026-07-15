// FAANG Level - TypeScript Basic Types and Type Inference

// 1. Primitive Types
const username: string = "faang_engineer";
const followers: number = 10000;
const isVerified: boolean = true;

// 2. Type Inference (No need to explicitly define types if assigning immediately)
let currentRole = "Junior"; // TS infers 'string'
currentRole = "Senior";
// currentRole = 1; // Error

// 3. Arrays and Tuples
const techStack: string[] = ["React", "TypeScript", "Next.js"];
const rgbColor: [number, number, number] = [255, 0, 0]; // Tuple: strictly 3 numbers

// 4. Union Types and Narrowing
type Status = "success" | "error" | "loading"; // String Literal Union Type

function printStatus(status: Status, statusCode: string | number) {
    console.log(`Status: ${status}`);
    
    // Type Narrowing: We must check the type before using specific methods
    if (typeof statusCode === "string") {
        console.log("Code is string:", statusCode.toUpperCase());
    } else {
        console.log("Code is number:", statusCode.toFixed(2));
    }
}

printStatus("success", 200);
printStatus("error", "404 Not Found");

// 5. The dangerous 'any' vs safe 'unknown'
let anything: any = "hello";
anything.map(); // No TS Error! Will crash at runtime.

let unknownThing: unknown = "hello";
// unknownThing.map(); // TS Error! Object is of type 'unknown'.

// To use unknown, you MUST narrow it first
if (Array.isArray(unknownThing)) {
    unknownThing.map(item => console.log(item)); // Safe!
}
