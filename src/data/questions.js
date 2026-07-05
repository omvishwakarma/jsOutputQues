export const CATEGORIES = {
  all: { label: 'All Topics', description: 'Mixed questions from every category' },
  basics: { label: 'Basics & Types', description: 'typeof, coercion, equality, arrays' },
  closures: { label: 'Closures', description: 'Lexical scope, closures, and IIFEs' },
  async: { label: 'Async / Promises', description: 'Promises, async/await, event loop' },
  hoisting: { label: 'Hoisting & Scope', description: 'var/let/const, TDZ, scope chains' },
  this: { label: 'This Keyword', description: 'this binding, call/apply, arrow functions' },
  objects: { label: 'Objects & ES6+', description: 'Prototypes, spread, ??, optional chaining' },
};

export const questions = [
  // Basics & Types
  {
    id: 1,
    category: 'basics',
    concept: 'typeof operator',
    code: `console.log(typeof null);`,
    options: ['"null"', '"object"', '"undefined"', '"number"'],
    answer: 1,
    explanation:
      'typeof null returns "object" — a long-standing JavaScript bug from the first implementation. null is stored with a type tag that typeof reads as "object", even though null is a primitive null value.',
  },
  {
    id: 2,
    category: 'basics',
    concept: 'Type coercion (+ operator)',
    code: `console.log(1 + "2" + 3);`,
    options: ['6', '"123"', '"33"', 'NaN'],
    answer: 1,
    explanation:
      'The + operator coerces operands to strings when either side is a string. 1 + "2" becomes "12", then "12" + 3 becomes "123". Evaluation is left-to-right, so numeric addition never happens here.',
  },
  {
    id: 3,
    category: 'basics',
    concept: 'Post-increment operator (x++)',
    code: `let x = 10;
console.log(x++);`,
    options: ['9', '10', '11', 'undefined'],
    answer: 1,
    explanation:
      'Post-increment (x++) returns the current value first, then increments. console.log(x++) logs 10, and only after that does x become 11. The logged value is always the value before the increment.',
  },
  {
    id: 4,
    category: 'basics',
    concept: 'Array coercion to string',
    code: `console.log([] + []);`,
    options: ['"[]"', '""', '0', 'undefined'],
    answer: 1,
    explanation:
      'Arrays are converted to strings via toString(), which calls join() with no separator. Empty arrays become "" (empty string). So [] + [] is "" + "" which equals "".',
  },
  {
    id: 5,
    category: 'basics',
    concept: 'Truthy values & double negation (!!)',
    code: `console.log(!!"false");`,
    options: ['false', 'true', '"false"', 'undefined'],
    answer: 1,
    explanation:
      'Any non-empty string is truthy, including "false". The !! operator converts a value to a strict boolean: !"false" is false, and !! gives true. The string content does not matter — only emptiness does.',
  },
  {
    id: 6,
    category: 'basics',
    concept: 'Array length property',
    code: `const arr = [1, 2, 3];
console.log(arr.length);`,
    options: ['2', '3', '4', 'undefined'],
    answer: 1,
    explanation:
      'The length property returns the number of elements in the array. [1, 2, 3] has exactly 3 elements, so arr.length is 3. Length is always one more than the highest numeric index for dense arrays.',
  },
  {
    id: 7,
    category: 'basics',
    concept: 'Loose equality (==)',
    code: `console.log(2 == "2");`,
    options: ['false', 'true', 'undefined', 'NaN'],
    answer: 1,
    explanation:
      '== performs type coercion before comparing. The string "2" is converted to the number 2, so 2 == 2 is true. This is why === is preferred — it avoids implicit conversion surprises.',
  },
  {
    id: 8,
    category: 'basics',
    concept: 'Strict equality (===)',
    code: `console.log(2 === "2");`,
    options: ['true', 'false', 'undefined', 'null'],
    answer: 1,
    explanation:
      '=== compares both value and type without coercion. 2 is a number and "2" is a string — different types, so the result is false. No conversion happens with strict equality.',
  },
  {
    id: 11,
    category: 'basics',
    concept: 'Floating-point precision',
    code: `console.log(0.1 + 0.2 === 0.3);`,
    options: ['true', 'false', 'undefined', 'NaN'],
    answer: 1,
    explanation:
      'JavaScript uses IEEE 754 floating-point arithmetic. 0.1 + 0.2 evaluates to 0.30000000000000004, not exactly 0.3. Strict equality (===) fails because the stored values differ at the bit level.',
  },
  {
    id: 12,
    category: 'basics',
    concept: 'Subtraction coercion (- operator)',
    code: `console.log("5" - 2);`,
    options: ['"3"', '3', 'NaN', 'undefined'],
    answer: 1,
    explanation:
      'Unlike +, the - operator always tries numeric conversion. "5" is coerced to the number 5, then 5 - 2 = 3. The result is a number, not a string.',
  },
  {
    id: 13,
    category: 'basics',
    concept: 'Reference types (objects & arrays)',
    code: `const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);`,
    options: ['3', '4', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'Arrays are reference types. b = a copies the reference, not the array itself — both variables point to the same array in memory. b.push(4) mutates that shared array, so a.length becomes 4.',
  },
  {
    id: 14,
    category: 'basics',
    concept: 'NaN identity (===)',
    code: `console.log(NaN === NaN);`,
    options: ['true', 'false', 'undefined', 'null'],
    answer: 1,
    explanation:
      'NaN is the only value in JavaScript that is not equal to itself per the IEEE 754 spec. Use Number.isNaN(value) or Object.is(value, NaN) to reliably check for NaN instead of ===.',
  },
  {
    id: 15,
    category: 'basics',
    concept: 'typeof NaN',
    code: `console.log(typeof NaN);`,
    options: ['"NaN"', '"number"', '"undefined"', '"object"'],
    answer: 1,
    explanation:
      'NaN means "Not a Number" but it is still of type number in JavaScript. typeof NaN returns "number". Use Number.isNaN() to check if a value is specifically NaN.',
  },
  {
    id: 16,
    category: 'basics',
    concept: 'Array + Object coercion',
    code: `console.log([] + {});`,
    options: ['"[]"', '"[object Object]"', '0', 'NaN'],
    answer: 1,
    explanation:
      'The + operator converts both sides to strings. [] becomes "" and {} becomes "[object Object]" via toString(). The result is "" + "[object Object]" = "[object Object]".',
  },
  {
    id: 17,
    category: 'basics',
    concept: 'Boolean to number coercion',
    code: `console.log(true + true);`,
    options: ['true', '2', '"truetrue"', 'NaN'],
    answer: 1,
    explanation:
      'In arithmetic, booleans coerce to numbers: true becomes 1. So true + true is 1 + 1 = 2. This is a classic interview trap — + with booleans performs addition, not concatenation.',
  },
  {
    id: 18,
    category: 'basics',
    concept: 'Mixed + and - coercion',
    code: `console.log("10" + 1 - 1);`,
    options: ['10', '100', '"100"', 'NaN'],
    answer: 1,
    explanation:
      'Evaluation is left-to-right. "10" + 1 coerces to string concatenation → "101". Then "101" - 1 coerces to numeric subtraction → 100. The string step happens before the minus.',
  },
  {
    id: 19,
    category: 'basics',
    concept: 'Unary plus (+) coercion',
    code: `console.log(+"42");`,
    options: ['"42"', '42', 'NaN', 'undefined'],
    answer: 1,
    explanation:
      'Unary + converts its operand to a number. +"42" parses the string "42" into the number 42. It is shorthand for Number("42").',
  },
  {
    id: 20,
    category: 'basics',
    concept: 'Falsy array vs empty array (==)',
    code: `console.log([] == ![]);`,
    options: ['true', 'false', 'undefined', 'throws error'],
    answer: 0,
    explanation:
      '![] is false because arrays are truthy. Then [] == false: [] coerces to "" then 0, and false coerces to 0. So 0 == 0 is true — one of the trickiest coercion puzzles in interviews.',
  },
  {
    id: 21,
    category: 'basics',
    concept: 'null vs undefined (==)',
    code: `console.log(null == undefined);`,
    options: ['true', 'false', 'null', 'undefined'],
    answer: 0,
    explanation:
      'The == spec treats null and undefined as equal to each other and only each other. null == undefined is true, but null == 0 or undefined == "" are all false.',
  },
  {
    id: 22,
    category: 'basics',
    concept: 'null vs undefined (===)',
    code: `console.log(null === undefined);`,
    options: ['true', 'false', 'null', 'undefined'],
    answer: 1,
    explanation:
      '=== checks both value and type. null and undefined are different types, so null === undefined is false. Only loose equality (==) treats them as equal.',
  },
  {
    id: 23,
    category: 'basics',
    concept: 'Array concatenation coercion',
    code: `console.log([1, 2] + [3, 4]);`,
    options: ['"[1,2,3,4]"', '"1,23,4"', '"1,2,3,4"', '[1,2,3,4]'],
    answer: 1,
    explanation:
      'Arrays convert to strings via join(","). [1,2] becomes "1,2" and [3,4] becomes "3,4". String concatenation gives "1,2" + "3,4" = "1,23,4" — no separator between them.',
  },
  {
    id: 24,
    category: 'basics',
    concept: 'Chained comparison operators',
    code: `console.log(3 > 2 > 1);`,
    options: ['true', 'false', '1', 'undefined'],
    answer: 1,
    explanation:
      'Comparisons are evaluated left-to-right without chaining logic. (3 > 2) is true, then true > 1 coerces true to 1, so 1 > 1 is false. It is NOT evaluated as 3 > 2 > 1 mathematically.',
  },
  {
    id: 25,
    category: 'basics',
    concept: 'Double typeof',
    code: `console.log(typeof typeof 1);`,
    options: ['"number"', '"string"', '"undefined"', '"object"'],
    answer: 1,
    explanation:
      'typeof 1 returns "number" (a string). typeof "number" returns "string" because the result of typeof is always a string. Double typeof always ends in "string".',
  },
  {
    id: 26,
    category: 'basics',
    concept: 'isNaN vs Number.isNaN',
    code: `console.log(isNaN("hello"));`,
    options: ['true', 'false', 'NaN', '"hello"'],
    answer: 0,
    explanation:
      'isNaN coerces its argument to a number first. Number("hello") is NaN, and isNaN(NaN) is true. Use Number.isNaN("hello") for false — it does not coerce and only returns true for actual NaN values.',
  },
  {
    id: 27,
    category: 'basics',
    concept: 'Nullish coalescing (??)',
    code: `console.log(null ?? "default");`,
    options: ['null', '"default"', 'undefined', '""'],
    answer: 1,
    explanation:
      '?? returns the right side only when the left is null or undefined. null ?? "default" returns "default". Unlike ||, it does not treat 0 or "" as falsy.',
  },
  {
    id: 28,
    category: 'basics',
    concept: 'Logical OR (||) vs nullish (??)',
    code: `console.log(0 ?? "default");`,
    options: ['0', '"default"', 'null', 'undefined'],
    answer: 0,
    explanation:
      '?? only triggers for null/undefined. 0 is a valid value, so 0 ?? "default" returns 0. Compare with 0 || "default" which would return "default" because 0 is falsy.',
  },
  {
    id: 29,
    category: 'basics',
    concept: 'Logical OR short-circuit',
    code: `console.log(0 || "default");`,
    options: ['0', '"default"', 'false', 'undefined'],
    answer: 1,
    explanation:
      '|| returns the first truthy value or the last operand. 0 is falsy, so evaluation continues to "default" which is truthy. Result is "default".',
  },

  // Closures
  {
    id: 50,
    category: 'closures',
    concept: 'Closures & persistent state',
    code: `function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const fn = outer();
console.log(fn());
console.log(fn());`,
    options: ['1 then 1', '1 then 2', '0 then 1', 'undefined then undefined'],
    answer: 1,
    explanation:
      'inner() forms a closure over count from outer\'s scope. Each call to fn() increments the same count variable. First call returns 1, second call returns 2 — the state persists between invocations.',
  },
  {
    id: 51,
    category: 'closures',
    concept: 'var in loops + closures',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    options: ['0, 1, 2', '3, 3, 3', '0, 0, 0', 'undefined x3'],
    answer: 1,
    explanation:
      'var is function-scoped, so there is only one shared i. The loop finishes with i = 3 before any setTimeout callback runs. All three callbacks close over the same i and log 3.',
  },
  {
    id: 52,
    category: 'closures',
    concept: 'Closure with parameters',
    code: `function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}
const add5 = makeAdder(5);
console.log(add5(3));`,
    options: ['3', '5', '8', 'undefined'],
    answer: 2,
    explanation:
      'makeAdder(5) returns a function that remembers x = 5 via closure. Calling add5(3) executes x + y = 5 + 3 = 8. The outer parameter stays alive as long as the inner function exists.',
  },
  {
    id: 53,
    category: 'closures',
    concept: 'IIFE (Immediately Invoked Function Expression)',
    code: `(function () {
  var x = 1;
  console.log(x);
})();`,
    options: ['undefined', '1', 'null', 'throws error'],
    answer: 1,
    explanation:
      'An IIFE runs immediately and creates its own scope. var x = 1 is local to that function. console.log(x) inside executes before the function returns, so it logs 1.',
  },
  {
    id: 54,
    category: 'closures',
    concept: 'let in loops + block scope',
    code: `const funcs = [];
for (let i = 0; i < 3; i++) {
  funcs.push(() => i);
}
console.log(funcs[0](), funcs[1](), funcs[2]());`,
    options: ['0 1 2', '3 3 3', 'undefined undefined undefined', '0 0 0'],
    answer: 0,
    explanation:
      'let creates a new binding per loop iteration. Each arrow function closes over its own i (0, 1, or 2). This is the fix for the classic var + setTimeout trap — block scope preserves the correct value.',
  },

  // Async / Promises
  {
    id: 30,
    category: 'async',
    concept: 'Event loop & macrotasks',
    code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`,
    options: ['A B C', 'A C B', 'B A C', 'C A B'],
    answer: 1,
    explanation:
      'Synchronous code runs first: A, then C. setTimeout schedules a macrotask on the event loop, which runs only after the call stack is empty. So B prints last — output is A C B.',
  },
  {
    id: 31,
    category: 'async',
    concept: 'Promise chaining (.then)',
    code: `Promise.resolve(1)
  .then((v) => v + 1)
  .then((v) => { console.log(v); });`,
    options: ['1', '2', 'undefined', 'Promise { 2 }'],
    answer: 1,
    explanation:
      'Promise.resolve(1) starts with value 1. First .then returns 1 + 1 = 2, which becomes the resolved value for the next .then. console.log(v) prints 2 — each .then receives the previous handler\'s return value.',
  },
  {
    id: 32,
    category: 'async',
    concept: 'async function return value',
    code: `async function foo() {
  return 42;
}
foo().then(console.log);`,
    options: ['42', 'undefined', 'Promise { 42 }', 'throws error'],
    answer: 0,
    explanation:
      'async functions always return a Promise. return 42 is auto-wrapped as Promise.resolve(42). .then(console.log) unwraps it and logs 42 — the resolved value, not the Promise object itself.',
  },
  {
    id: 33,
    category: 'async',
    concept: 'await keyword',
    code: `async function bar() {
  console.log(await Promise.resolve("hi"));
}
bar();`,
    options: ['"hi"', 'Promise { "hi" }', 'undefined', 'throws error'],
    answer: 0,
    explanation:
      'await pauses the async function until the Promise resolves, then unwraps the value. Promise.resolve("hi") resolves to "hi", so console.log receives the string "hi" directly — not a Promise.',
  },
  {
    id: 34,
    category: 'async',
    concept: 'Microtasks vs synchronous code',
    code: `console.log("start");
Promise.resolve().then(() => console.log("micro"));
console.log("end");`,
    options: ['start micro end', 'start end micro', 'micro start end', 'end start micro'],
    answer: 1,
    explanation:
      'Synchronous code runs first: "start", then "end". Promise .then callbacks are microtasks — they run after the current script finishes but before the next macrotask. So "micro" prints last.',
  },
  {
    id: 35,
    category: 'async',
    concept: 'Promise rejection & .catch()',
    code: `Promise.reject("err")
  .catch((e) => console.log(e));`,
    options: ['undefined', '"err"', 'throws error', 'Promise { rejected }'],
    answer: 1,
    explanation:
      'Promise.reject("err") creates a rejected Promise with reason "err". .catch() handles the rejection and logs the reason. The error is caught — it does not throw to the global scope.',
  },

  // Hoisting & Scope
  {
    id: 40,
    category: 'hoisting',
    concept: 'var hoisting',
    code: `console.log(a);
var a = 5;`,
    options: ['5', 'undefined', 'null', 'throws ReferenceError'],
    answer: 1,
    explanation:
      'var declarations are hoisted to the top of their scope and initialized as undefined. At console.log(a), a exists but has not been assigned 5 yet. So it logs undefined, not a ReferenceError.',
  },
  {
    id: 41,
    category: 'hoisting',
    concept: 'Temporal Dead Zone (let)',
    code: `console.log(b);
let b = 5;`,
    options: ['5', 'undefined', 'null', 'throws ReferenceError'],
    answer: 3,
    explanation:
      'let is hoisted but not initialized — it sits in the Temporal Dead Zone until its declaration line. Accessing b before let b = 5 throws ReferenceError. Unlike var, there is no undefined fallback.',
  },
  {
    id: 42,
    category: 'hoisting',
    concept: 'var function scope in loops',
    code: `let count = 0;
for (var i = 0; i < 3; i++) {
  count++;
}
console.log(i);`,
    options: ['2', '3', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'var is function-scoped, not block-scoped, so i leaks outside the for loop. After three iterations the condition i < 3 fails when i reaches 3. console.log(i) prints 3 — the final loop value.',
  },
  {
    id: 43,
    category: 'hoisting',
    concept: 'typeof & hoisting safety',
    code: `function test() {
  console.log(typeof foo);
  var foo = 10;
}
test();`,
    options: ['"number"', '"undefined"', '10', 'throws error'],
    answer: 1,
    explanation:
      'var foo is hoisted inside test() and initialized as undefined. typeof foo is safe even before the assignment line — it returns "undefined" instead of throwing. typeof is the one operator that works in the TDZ-like hoisted state of var.',
  },
  {
    id: 44,
    category: 'hoisting',
    concept: 'Accessing missing object properties',
    code: `const obj = { a: 1 };
console.log(obj.b);`,
    options: ['null', '0', 'undefined', 'throws error'],
    answer: 2,
    explanation:
      'Accessing a property that does not exist on an object returns undefined — no error is thrown. obj has only property a, so obj.b is undefined. This is different from accessing an undeclared variable.',
  },
  {
    id: 45,
    category: 'hoisting',
    concept: 'Block scope (let)',
    code: `{
  let x = 1;
}
console.log(x);`,
    options: ['1', 'undefined', 'null', 'throws ReferenceError'],
    answer: 3,
    explanation:
      'let x = 1 is confined to the block { }. Outside that block, x does not exist in scope. console.log(x) throws ReferenceError because x is not accessible beyond its block.',
  },

  // More Closures
  {
    id: 55,
    category: 'closures',
    concept: 'IIFE fix for var in loop',
    code: `for (var i = 0; i < 3; i++) {
  (function (j) {
    setTimeout(() => console.log(j), 0);
  })(i);
}`,
    options: ['0, 1, 2', '3, 3, 3', '0, 0, 0', 'undefined x3'],
    answer: 0,
    explanation:
      'The IIFE creates a new scope per iteration with its own j parameter capturing the current i. Each setTimeout callback closes over a different j (0, 1, 2). This is the classic pre-let fix for the loop closure bug.',
  },
  {
    id: 56,
    category: 'closures',
    concept: 'Closure with mutable state',
    code: `function create() {
  let a = 10;
  return {
    get() { return a; },
    set(val) { a = val; }
  };
}
const c = create();
c.set(20);
console.log(c.get());`,
    options: ['10', '20', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'get() and set() both close over the same variable a in create\'s scope. c.set(20) mutates that enclosed variable. c.get() returns the updated value 20 — closures can share mutable state.',
  },
  {
    id: 57,
    category: 'closures',
    concept: 'Nested closures',
    code: `function outer(x) {
  return function middle(y) {
    return function inner(z) {
      return x + y + z;
    };
  };
}
console.log(outer(1)(2)(3));`,
    options: ['6', '"123"', 'undefined', 'NaN'],
    answer: 0,
    explanation:
      'Each returned function closes over its parent scope. outer(1) captures x=1, middle(2) captures y=2, inner(3) captures z=3. Curried call returns 1 + 2 + 3 = 6.',
  },
  {
    id: 58,
    category: 'closures',
    concept: 'Closure in setTimeout delay',
    code: `function delay(msg) {
  setTimeout(function () {
    console.log(msg);
  }, 0);
}
delay("hello");`,
    options: ['"hello"', 'undefined', 'null', 'throws error'],
    answer: 0,
    explanation:
      'The regular function inside setTimeout forms a closure over the parameter msg. When the callback runs, msg is still "hello" from the enclosing delay() call. Closures preserve variables even after the outer function returns.',
  },

  // More Async
  {
    id: 36,
    category: 'async',
    concept: 'Sync vs microtask vs macrotask',
    code: `console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);`,
    options: ['1 2 3 4', '1 4 3 2', '1 4 2 3', '1 3 4 2'],
    answer: 1,
    explanation:
      'Sync code runs first: 1, 4. Then all microtasks drain: 3. Then the next macrotask (setTimeout): 2. This sync → microtasks → macrotasks order is the #1 event loop interview question.',
  },
  {
    id: 37,
    category: 'async',
    concept: 'async/await execution order',
    code: `async function test() {
  console.log(1);
  await Promise.resolve();
  console.log(2);
}
console.log(3);
test();
console.log(4);`,
    options: ['1 2 3 4', '3 1 4 2', '3 4 1 2', '1 3 2 4'],
    answer: 1,
    explanation:
      'Sync: 3 prints, test() starts and logs 1, hits await (schedules continuation as microtask), then 4 prints. After sync finishes, the await continuation runs and logs 2. Order: 3, 1, 4, 2.',
  },
  {
    id: 38,
    category: 'async',
    concept: 'Parallel Promise chains',
    code: `Promise.resolve()
  .then(() => console.log(1))
  .then(() => console.log(2));
Promise.resolve()
  .then(() => console.log(3))
  .then(() => console.log(4));`,
    options: ['1 2 3 4', '1 3 2 4', '3 1 4 2', '1 3 4 2'],
    answer: 1,
    explanation:
      'Both chains start simultaneously. First microtask round: 1 and 3 (interleaved). Second round: 2 and 4. Independent promise chains interleave at each .then level — output is 1, 3, 2, 4.',
  },
  {
    id: 39,
    category: 'async',
    concept: 'Microtask inside macrotask',
    code: `console.log(1);
setTimeout(() => {
  console.log(2);
  Promise.resolve().then(() => console.log(3));
}, 0);
console.log(4);`,
    options: ['1 4 2 3', '1 2 3 4', '1 4 3 2', '1 2 4 3'],
    answer: 0,
    explanation:
      'Sync: 1, 4. Macrotask runs: logs 2, queues microtask 3. Microtask queue drains before next macrotask: logs 3. Order: 1, 4, 2, 3.',
  },
  {
    id: 60,
    category: 'async',
    concept: 'setTimeout nesting + microtasks',
    code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => {
  console.log("C");
  setTimeout(() => console.log("D"), 0);
});
console.log("E");`,
    options: ['A E C B D', 'A E B C D', 'A C E B D', 'A E C D B'],
    answer: 0,
    explanation:
      'Sync: A, E. Microtask: C (also queues setTimeout D). Macrotask 1: B. Microtasks from B: none. Macrotask 2: D. Final order: A, E, C, B, D — a top-tier event loop puzzle.',
  },
  {
    id: 61,
    category: 'async',
    concept: 'async function without await',
    code: `async function foo() {
  console.log(1);
  console.log(2);
}
foo();
console.log(3);`,
    options: ['1 2 3', '3 1 2', '1 3 2', '3 2 1'],
    answer: 0,
    explanation:
      'Without await, an async function runs synchronously until the first await or return. foo() logs 1 and 2 immediately, then 3 logs. No microtasks are scheduled — it behaves like a normal function here.',
  },
  {
    id: 62,
    category: 'async',
    concept: 'Promise.resolve vs new Promise',
    code: `console.log(1);
Promise.resolve().then(() => console.log(2));
new Promise((resolve) => {
  console.log(3);
  resolve();
}).then(() => console.log(4));
console.log(5);`,
    options: ['1 3 5 2 4', '1 5 3 2 4', '1 3 5 4 2', '1 2 3 4 5'],
    answer: 0,
    explanation:
      'Sync: 1, then executor runs 3, then 5. Microtasks in order queued: 2, then 4. Drain: 2, 4. Output: 1, 3, 5, 2, 4. The Promise executor always runs synchronously.',
  },
  {
    id: 63,
    category: 'async',
    concept: 'queueMicrotask priority',
    code: `console.log(1);
queueMicrotask(() => console.log(2));
Promise.resolve().then(() => console.log(3));
console.log(4);`,
    options: ['1 4 2 3', '1 4 3 2', '1 2 3 4', '1 3 4 2'],
    answer: 0,
    explanation:
      'Sync: 1, 4. Both queueMicrotask and Promise.then use the microtask queue, executed in FIFO order. queueMicrotask was queued first, so 2 prints before 3. Output: 1, 4, 2, 3.',
  },

  // More Hoisting
  {
    id: 46,
    category: 'hoisting',
    concept: 'Function declaration hoisting',
    code: `foo();
function foo() {
  console.log("works");
}`,
    options: ['"works"', 'undefined', 'throws ReferenceError', 'throws TypeError'],
    answer: 0,
    explanation:
      'Function declarations are fully hoisted — both name and body are available before the line. Calling foo() before its declaration works and logs "works". This is different from function expressions.',
  },
  {
    id: 47,
    category: 'hoisting',
    concept: 'Function expression hoisting',
    code: `bar();
var bar = function () {
  console.log("hi");
};`,
    options: ['"hi"', 'undefined', 'throws ReferenceError', 'throws TypeError'],
    answer: 3,
    explanation:
      'var bar is hoisted as undefined. Calling bar() before assignment tries to call undefined as a function, throwing TypeError: bar is not a function. Only declarations are fully hoisted, not expressions.',
  },
  {
    id: 48,
    category: 'hoisting',
    concept: 'let shadowing + TDZ',
    code: `const x = 1;
function foo() {
  console.log(x);
  let x = 2;
}
foo();`,
    options: ['1', '2', 'undefined', 'throws ReferenceError'],
    answer: 3,
    explanation:
      'The local let x shadows the outer x for the entire function body. Due to the Temporal Dead Zone, accessing x at console.log(x) throws ReferenceError — even though outer x = 1 exists.',
  },
  {
    id: 49,
    category: 'hoisting',
    concept: 'Block shadowing (let)',
    code: `let x = 10;
{
  let x = 20;
  console.log(x);
}
console.log(x);`,
    options: ['20 then 10', '10 then 20', '20 then 20', 'throws error'],
    answer: 0,
    explanation:
      'Inner let x = 20 shadows the outer x inside the block. First console.log prints 20 (inner). After the block, outer x is still 10. Block-scoped let enables shadowing without affecting the outer binding.',
  },
  {
    id: 70,
    category: 'hoisting',
    concept: 'const must be initialized',
    code: `const x;
console.log(x);`,
    options: ['undefined', 'null', 'throws SyntaxError', 'throws ReferenceError'],
    answer: 2,
    explanation:
      'const requires an initializer at declaration time. const x without a value is a SyntaxError caught at parse time — the code never runs. This is stricter than let which allows uninitialized declaration in TDZ.',
  },
  {
    id: 71,
    category: 'hoisting',
    concept: 'Function vs variable hoisting priority',
    code: `console.log(typeof foo);
var foo = 5;
function foo() {
  return "fn";
}`,
    options: ['"function"', '"number"', '"undefined"', 'throws error'],
    answer: 0,
    explanation:
      'Function declarations are hoisted above var declarations. At console.log, foo is the hoisted function, so typeof foo is "function". The var assignment happens later and would overwrite foo only at runtime.',
  },

  // This Keyword
  {
    id: 90,
    category: 'this',
    concept: 'Method call — implicit this',
    code: `const obj = {
  name: "JS",
  getName() {
    return this.name;
  }
};
console.log(obj.getName());`,
    options: ['"JS"', 'undefined', 'null', 'throws error'],
    answer: 0,
    explanation:
      'When called as obj.getName(), this inside getName refers to obj (the call site). this.name resolves to "JS". Method calls set this to the object before the dot.',
  },
  {
    id: 91,
    category: 'this',
    concept: 'Lost this binding',
    code: `const obj = {
  name: "JS",
  getName() {
    return this.name;
  }
};
const fn = obj.getName;
console.log(fn());`,
    options: ['"JS"', 'undefined', 'null', 'throws TypeError'],
    answer: 1,
    explanation:
      'Extracting obj.getName into fn loses the object context. fn() is a plain call, so this is undefined in strict mode (ES modules). No object owns the call — this.name is undefined.',
  },
  {
    id: 92,
    category: 'this',
    concept: 'Destructuring loses this',
    code: `const obj = {
  value: 42,
  getValue() {
    return this.value;
  }
};
const { getValue } = obj;
console.log(getValue());`,
    options: ['42', 'undefined', 'null', 'throws TypeError'],
    answer: 1,
    explanation:
      'Destructuring extracts the function without its object context. getValue() is a standalone call — this is undefined in strict mode. Always use obj.getValue() or bind/call to preserve this.',
  },
  {
    id: 93,
    category: 'this',
    concept: 'call() explicit binding',
    code: `function greet() {
  return "Hello, " + this.name;
}
const person = { name: "Alice" };
console.log(greet.call(person));`,
    options: ['"Hello, Alice"', 'undefined', '"Hello, undefined"', 'throws error'],
    answer: 0,
    explanation:
      'call() explicitly sets this to the first argument. greet.call(person) makes this = person inside greet. Returns "Hello, " + "Alice" = "Hello, Alice".',
  },
  {
    id: 94,
    category: 'this',
    concept: 'Nested object this',
    code: `const obj = {
  a: 1,
  b: {
    a: 2,
    getA() {
      return this.a;
    }
  }
};
console.log(obj.b.getA());`,
    options: ['1', '2', 'undefined', 'NaN'],
    answer: 1,
    explanation:
      'this is determined by how getA is called: obj.b.getA(). Here this refers to obj.b (the object before the dot), not the outer obj. this.a is 2.',
  },
  {
    id: 95,
    category: 'this',
    concept: 'Arrow function lexical this',
    code: `const obj = {
  name: "JS",
  getName: () => {
    return this.name;
  }
};
console.log(obj.getName());`,
    options: ['"JS"', 'undefined', 'null', 'throws error'],
    answer: 1,
    explanation:
      'Arrow functions do NOT have their own this — they inherit this from the enclosing lexical scope. In a module, outer this is undefined, so this.name is undefined regardless of obj.getName() call.',
  },
  {
    id: 96,
    category: 'this',
    concept: 'Arrow vs regular in object',
    code: `const obj = {
  value: 100,
  regular: function () {
    return this.value;
  },
  arrow: () => {
    return this.value;
  }
};
console.log(obj.regular());`,
    options: ['100', 'undefined', 'null', 'NaN'],
    answer: 0,
    explanation:
      'regular is a normal function — obj.regular() sets this to obj, returning 100. Compare with obj.arrow() which would return undefined because arrow functions ignore the call-site this.',
  },
  {
    id: 97,
    category: 'this',
    concept: 'bind() permanent this',
    code: `function greet() {
  return this.greeting;
}
const en = { greeting: "Hello" };
const bound = greet.bind(en);
console.log(bound());`,
    options: ['"Hello"', 'undefined', 'null', 'throws error'],
    answer: 0,
    explanation:
      'bind() creates a new function with this permanently set to en. bound() will always use en as this, regardless of how it is called. Returns en.greeting = "Hello".',
  },

  // Objects & ES6+
  {
    id: 100,
    category: 'objects',
    concept: 'Shallow spread copy',
    code: `const a = { x: 1, y: 2 };
const b = { ...a, x: 3 };
console.log(a.x, b.x);`,
    options: ['1 and 3', '3 and 3', '1 and 1', '3 and 1'],
    answer: 0,
    explanation:
      'Spread creates a shallow copy. b gets a copy of a\'s properties, then x is overwritten to 3 in b only. Original a.x stays 1. b.x is 3.',
  },
  {
    id: 101,
    category: 'objects',
    concept: 'Prototype chain',
    code: `function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " speaks";
};
const dog = new Animal("Rex");
console.log(dog.speak());`,
    options: ['"Rex speaks"', 'undefined', 'throws error', '"speaks"'],
    answer: 0,
    explanation:
      'new Animal("Rex") creates an object whose [[Prototype]] is Animal.prototype. dog.speak() is found on the prototype chain. this inside speak is dog, so returns "Rex speaks".',
  },
  {
    id: 102,
    category: 'objects',
    concept: '__proto__ vs prototype',
    code: `function Foo() {}
const f = new Foo();
console.log(f.__proto__ === Foo.prototype);`,
    options: ['true', 'false', 'undefined', 'null'],
    answer: 0,
    explanation:
      'When you use new Foo(), the instance f\'s internal [[Prototype]] (accessed via __proto__) points to Foo.prototype. They are the same object — the foundation of JavaScript inheritance.',
  },
  {
    id: 103,
    category: 'objects',
    concept: 'Optional chaining (?.)',
    code: `const user = { name: "Bob" };
console.log(user?.address?.city);`,
    options: ['undefined', 'null', 'throws error', '""'],
    answer: 0,
    explanation:
      'Optional chaining short-circuits on null/undefined. user.address is undefined, so ?.city stops and returns undefined without throwing. Safe deep property access without nested if checks.',
  },
  {
    id: 104,
    category: 'objects',
    concept: 'Spread operator on strings',
    code: `console.log([..."hi"]);`,
    options: ['["hi"]', '["h", "i"]', '"hi"', 'throws error'],
    answer: 1,
    explanation:
      'Spread iterates over any iterable. Strings are iterable by character. ..."hi" spreads into individual elements "h" and "i", producing ["h", "i"].',
  },
  {
    id: 105,
    category: 'objects',
    concept: 'Object.keys length',
    code: `const obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj).length);`,
    options: ['2', '3', '4', 'undefined'],
    answer: 1,
    explanation:
      'Object.keys() returns an array of own enumerable property names. { a, b, c } has 3 keys, so .length is 3. It does not include inherited properties from the prototype chain.',
  },
  {
    id: 106,
    category: 'objects',
    concept: 'hasOwnProperty',
    code: `const person = { name: "Alice" };
console.log(person.hasOwnProperty("name"));`,
    options: ['true', 'false', 'undefined', 'throws error'],
    answer: 0,
    explanation:
      'hasOwnProperty checks if the property exists directly on the object (not inherited). person owns "name", so it returns true. Inherited properties like toString would return false.',
  },
  {
    id: 107,
    category: 'objects',
    concept: 'Array map + filter chain',
    code: `const nums = [1, 2, 3, 4];
const result = nums
  .map(n => n * 2)
  .filter(n => n > 4);
console.log(result);`,
    options: ['[6, 8]', '[4, 6, 8]', '[2, 4, 6, 8]', '[8]'],
    answer: 0,
    explanation:
      'map doubles: [2, 4, 6, 8]. filter keeps values > 4: 6 and 8 pass, 2 and 4 do not. Result is [6, 8]. Method chaining is evaluated left to right.',
  },
  {
    id: 108,
    category: 'objects',
    concept: 'const object mutation',
    code: `const obj = { count: 1 };
obj.count = 2;
console.log(obj.count);`,
    options: ['1', '2', 'throws TypeError', 'undefined'],
    answer: 1,
    explanation:
      'const prevents reassignment of the binding, not mutation of the object. obj.count = 2 modifies the object in place — perfectly valid. obj = {} would throw TypeError.',
  },
  {
    id: 109,
    category: 'objects',
    concept: 'Object.freeze behavior',
    code: `const obj = Object.freeze({ x: 1 });
obj.x = 2;
console.log(obj.x);`,
    options: ['1', '2', 'undefined', 'throws TypeError'],
    answer: 0,
    explanation:
      'Object.freeze makes properties non-writable. obj.x = 2 silently fails in non-strict mode (x stays 1). In strict mode it would throw TypeError. The frozen value remains 1.',
  },
  {
    id: 110,
    category: 'objects',
    concept: 'Destructuring with defaults',
    code: `const { a = 10, b = 20 } = { a: 5 };
console.log(a, b);`,
    options: ['5 20', '10 20', '5 5', 'undefined 20'],
    answer: 0,
    explanation:
      'Destructuring assigns a = 5 from the object (default not used). b is missing, so default 20 applies. Result: 5 and 20. Defaults only apply when the property is undefined or missing.',
  },
  {
    id: 111,
    category: 'objects',
    concept: 'JSON.parse typeof',
    code: `console.log(typeof JSON.parse('{"a":1}'));`,
    options: ['"string"', '"object"', '"json"', '"undefined"'],
    answer: 1,
    explanation:
      'JSON.parse converts a JSON string into a JavaScript value. \'{"a":1}\' parses to a plain object. typeof that object is "object". JSON.parse never returns a string.',
  },
];

export function getQuestionsByCategory(category) {
  if (category === 'all') return questions;
  return questions.filter((q) => q.category === category);
}
