import { isLocalhost } from "./src/shared/guard.js";

console.log(isLocalhost("http://localhost:3000"));       // true
console.log(isLocalhost("http://127.0.0.1:8080"));      // true
console.log(isLocalhost("https://staging.example.com")); // false