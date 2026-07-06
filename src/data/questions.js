export const CATEGORIES = {
  all: { label: 'All Topics', description: 'Mixed questions from every category' },
  basics: { label: 'Basics & Types', description: 'typeof, coercion, equality, arrays' },
  closures: { label: 'Closures', description: 'Lexical scope, closures, and IIFEs' },
  async: { label: 'Async / Promises', description: 'Promises, async/await, event loop' },
  hoisting: { label: 'Hoisting & Scope', description: 'var/let/const, TDZ, scope chains' },
  this: { label: 'This Keyword', description: 'this binding, call/apply, arrow functions' },
  objects: { label: 'Objects & ES6+', description: 'Prototypes, spread, ??, optional chaining' },
  react: { label: 'React', description: 'Hooks, rendering, JSX, lifecycle & batching' },
  arrays: { label: 'Arrays & Methods', description: 'map, filter, reduce, sort, iteration' },
  browser: { label: 'Browser & DOM', description: 'Events, storage, Web APIs, rendering' },
  testSeries: {
    label: '30 Q Test Series',
    description: 'Mock test — 30 mixed questions from every category',
  },
};

export const TEST_SERIES_KEY = 'testSeries';
export const TEST_SERIES_SIZE = 30;

export const TOPIC_CATEGORIES = Object.keys(CATEGORIES).filter(
  (key) => key !== 'all' && key !== TEST_SERIES_KEY
);

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function buildTestSeries(size = TEST_SERIES_SIZE) {
  const pools = TOPIC_CATEGORIES.map((cat) =>
    shuffleArray(questions.filter((q) => q.category === cat))
  );

  const picked = [];
  let round = 0;

  while (picked.length < size) {
    let added = false;
    for (const pool of pools) {
      if (picked.length >= size) break;
      if (round < pool.length) {
        picked.push(pool[round]);
        added = true;
      }
    }
    round++;
    if (!added) break;
  }

  return shuffleArray(picked);
}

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

  // React
  {
    id: 120,
    category: 'react',
    concept: 'JSX compilation',
    code: `const element = <h1 className="title">Hello</h1>;
// What does JSX compile to?`,
    options: [
      'React.createElement("h1", { className: "title" }, "Hello")',
      'document.createElement("h1")',
      '"<h1 class=\\"title\\">Hello</h1>"',
      'new HTMLElement("h1")',
    ],
    answer: 0,
    explanation:
      'JSX is syntactic sugar for React.createElement(type, props, children). Babel transforms <h1 className="title">Hello</h1> into a createElement call. JSX does not create real DOM nodes directly.',
  },
  {
    id: 121,
    category: 'react',
    concept: 'useState initial render',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  console.log(count);
  return <div>{count}</div>;
}
// First render — what is logged?`,
    options: ['0', '1', 'undefined', 'null'],
    answer: 0,
    explanation:
      'useState(0) initializes count to 0 on the first render. console.log runs during render with the current state value. On mount, count is 0 before any setCount call.',
  },
  {
    id: 122,
    category: 'react',
    concept: 'State updates are asynchronous',
    code: `function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(1);
    console.log(count);
  };
}
// User clicks once (count was 0). What logs?`,
    options: ['0', '1', 'undefined', '2'],
    answer: 0,
    explanation:
      'setCount schedules a re-render — it does not update count immediately. console.log(count) still reads the value from the current render closure, which is 0. The UI updates to 1 only after the next render.',
  },
  {
    id: 123,
    category: 'react',
    concept: 'Duplicate setState with same value',
    code: `function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
  };
}
// One click starting from 0. Final count?`,
    options: ['0', '1', '2', '3'],
    answer: 1,
    explanation:
      'Both setCount(count + 1) use count = 0 from the same render. React batches them into one update: 0 + 1 = 1, not 1 + 1 = 2. Functional form setCount(c => c + 1) twice would give 2.',
  },
  {
    id: 124,
    category: 'react',
    concept: 'Functional state updates',
    code: `function App() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(c => c + 1);
    setCount(c => c + 1);
  };
}
// One click starting from 0. Final count?`,
    options: ['0', '1', '2', '3'],
    answer: 2,
    explanation:
      'Functional updates receive the latest pending state. First: 0 → 1. Second: 1 → 2. React queues both updaters and applies them sequentially. Result is 2 — the correct pattern when updating based on previous state.',
  },
  {
    id: 125,
    category: 'react',
    concept: 'useEffect with empty deps (mount)',
    code: `useEffect(() => {
  console.log("effect runs");
}, []);
// When does this log?`,
    options: [
      'After every render',
      'Only after the first paint (mount)',
      'Before the component renders',
      'Never — empty array is invalid',
    ],
    answer: 1,
    explanation:
      'An empty dependency array [] means the effect runs once after the initial render is committed to the DOM. It does not run on re-renders. useEffect always runs after paint, never before render.',
  },
  {
    id: 126,
    category: 'react',
    concept: 'useEffect cleanup order',
    code: `useEffect(() => {
  console.log("setup");
  return () => console.log("cleanup");
}, [dep]);
// dep changes from A to B. What logs?`,
    options: [
      'setup only',
      'cleanup then setup',
      'setup then cleanup',
      'cleanup only',
    ],
    answer: 1,
    explanation:
      'When a dependency changes, React runs the previous effect\'s cleanup first, then the new setup. Order: cleanup (for old dep) → setup (for new dep). On unmount, only cleanup runs.',
  },
  {
    id: 127,
    category: 'react',
    concept: 'useEffect without dependency array',
    code: `useEffect(() => {
  console.log("ran");
});
// How often does this run?`,
    options: [
      'Once on mount only',
      'After every render',
      'Never',
      'Only when props change',
    ],
    answer: 1,
    explanation:
      'Omitting the dependency array means the effect runs after every render — mount and every update. [] runs once; [dep] runs when dep changes. No array = run every time.',
  },
  {
    id: 128,
    category: 'react',
    concept: 'Parent-child render order',
    code: `function Parent() {
  console.log("Parent");
  return <Child />;
}
function Child() {
  console.log("Child");
  return <div />;
}
// First render order?`,
    options: ['Child then Parent', 'Parent then Child', 'Child only', 'Parent only'],
    answer: 1,
    explanation:
      'React renders top-down. Parent runs first and returns JSX containing Child. React then renders Child. Console order: "Parent" then "Child". Parents always render before their children.',
  },
  {
    id: 129,
    category: 'react',
    concept: 'Props are read-only',
    code: `function Greeting({ name }) {
  name = "Changed";
  return <h1>{name}</h1>;
}
// What does React recommend?`,
    options: [
      'This is fine — props are mutable',
      'Never mutate props — treat them as immutable',
      'Props auto-update when mutated',
      'Only class components can mutate props',
    ],
    answer: 1,
    explanation:
      'Props flow one way: parent to child. Mutating props breaks React\'s data model and can cause unpredictable renders. Always treat props as read-only and use state for local changes.',
  },
  {
    id: 130,
    category: 'react',
    concept: 'List keys purpose',
    code: `{items.map((item) => (
  <li key={item.id}>{item.name}</li>
))}
// Why is key={item.id} important?`,
    options: [
      'Keys style list items in CSS',
      'Keys help React identify which items changed, were added, or removed',
      'Keys are required only for class components',
      'Keys prevent re-renders entirely',
    ],
    answer: 1,
    explanation:
      'Keys give list items a stable identity across re-renders. React uses them during reconciliation to match old and new elements efficiently. Using index as key on reorderable lists causes bugs.',
  },
  {
    id: 131,
    category: 'react',
    concept: 'useRef does not re-render',
    code: `function App() {
  const countRef = useRef(0);
  const handleClick = () => {
    countRef.current += 1;
    console.log(countRef.current);
  };
}
// Three clicks. How many re-renders?`,
    options: ['0', '1', '2', '3'],
    answer: 0,
    explanation:
      'Updating ref.current does not trigger a re-render. useRef returns a mutable box that persists across renders without causing updates. Use refs for DOM access or values that should not affect the UI.',
  },
  {
    id: 132,
    category: 'react',
    concept: 'Conditional rendering with &&',
    code: `{count && <span>{count}</span>}
// count = 0. What renders?`,
    options: ['Nothing (null)', '0', '<span>0</span>', 'undefined'],
    answer: 1,
    explanation:
      'In JSX, {0 && <Component />} evaluates to 0 because && returns the first falsy operand. React renders 0 on screen. Use count > 0 && or a ternary to avoid showing 0.',
  },
  {
    id: 133,
    category: 'react',
    concept: 'React 18 automatic batching',
    code: `function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const handleClick = () => {
    setA(1);
    setB(1);
  };
}
// One click. How many re-renders?`,
    options: ['0', '1', '2', '3'],
    answer: 1,
    explanation:
      'React 18 batches multiple setState calls inside event handlers, promises, and timeouts into a single re-render. setA and setB together cause one render, not two. This improves performance.',
  },
  {
    id: 134,
    category: 'react',
    concept: 'Stale closure in useEffect',
    code: `function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      console.log(count);
    }, 1000);
  }, []);
}
// After count becomes 5, what does interval log?`,
    options: ['Always 0', 'Always 5', '0 then 5', 'undefined'],
    answer: 0,
    explanation:
      'Empty deps [] captures count = 0 from the first render forever — a stale closure. The interval always logs 0. Fix: add count to deps, use functional setCount, or use a ref for the latest value.',
  },
  {
    id: 135,
    category: 'react',
    concept: 'Children prop',
    code: `function Card({ children }) {
  return <div className="card">{children}</div>;
}
<Card><p>Hello</p></Card>
// What is children?`,
    options: [
      'A string "Hello"',
      'The <p>Hello</p> React element passed between tags',
      'undefined',
      'An array of all props',
    ],
    answer: 1,
    explanation:
      'Content between opening and closing component tags is passed as the children prop. Here children is the React element <p>Hello</p>. children enables composition — wrapping content in reusable containers.',
  },
  {
    id: 136,
    category: 'react',
    concept: 'Controlled vs uncontrolled input',
    code: `// Controlled:
<input value={text} onChange={e => setText(e.target.value)} />
// Uncontrolled:
<input defaultValue="hi" ref={inputRef} />
// Who owns the input value in controlled?`,
    options: [
      'The DOM',
      'React state',
      'The ref',
      'Neither — browser only',
    ],
    answer: 1,
    explanation:
      'In a controlled component, React state is the single source of truth — value={text} drives what appears in the input. In uncontrolled, the DOM holds the value and you read it via ref when needed.',
  },
  {
    id: 137,
    category: 'react',
    concept: 'Fragment syntax',
    code: `function List() {
  return (
    <>
      <li>One</li>
      <li>Two</li>
    </>
  );
}
// What does <>...</> compile to?`,
    options: [
      'A <div> wrapper',
      'React.Fragment — no extra DOM node',
      'An array of elements only',
      'Invalid JSX',
    ],
    answer: 1,
    explanation:
      'Short syntax <>...</> is React.Fragment. It groups children without adding an extra DOM element. Useful when you need multiple siblings but cannot wrap in div (e.g. table rows, lists).',
  },
  {
    id: 138,
    category: 'react',
    concept: 'Strict Mode double invoke (dev)',
    code: `// React.StrictMode in development
useEffect(() => {
  console.log("mounted");
  return () => console.log("unmounted");
}, []);
// In dev with StrictMode, what happens on mount?`,
    options: [
      'Logs "mounted" once',
      'Logs "mounted", "unmounted", "mounted"',
      'Logs nothing',
      'Throws an error',
    ],
    answer: 1,
    explanation:
      'In development, StrictMode intentionally double-invokes effects to surface side-effect bugs. Mount → unmount → remount simulates cleanup. Production runs effects once. This catches missing cleanup logic.',
  },
  {
    id: 139,
    category: 'react',
    concept: 'Lifting state up',
    code: `// Sibling A and B both need shared count.
// Best pattern?`,
    options: [
      'Duplicate useState in both siblings',
      'Store count in parent, pass via props',
      'Use global variable',
      'Mutate props between siblings',
    ],
    answer: 1,
    explanation:
      'When siblings need the same data, lift state to their closest common parent. Parent holds state and passes count + setCount as props. One source of truth — the core React pattern for shared state.',
  },
  {
    id: 140,
    category: 'react',
    concept: 'useMemo purpose',
    code: `const expensive = useMemo(
  () => computeHeavy(a, b),
  [a, b]
);
// When does computeHeavy re-run?`,
    options: [
      'Every render',
      'Only when a or b changes',
      'Only on mount',
      'Never — memoized forever',
    ],
    answer: 1,
    explanation:
      'useMemo caches a computed value and recomputes only when dependencies [a, b] change. Skips expensive work on unrelated re-renders. Do not overuse — measure first; use for genuinely costly calculations.',
  },
  {
    id: 141,
    category: 'react',
    concept: 'useCallback purpose',
    code: `const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
// What does useCallback return?`,
    options: [
      'A new function every render',
      'The same function reference while id is unchanged',
      'A memoized return value',
      'undefined until id changes',
    ],
    answer: 1,
    explanation:
      'useCallback memoizes the function itself, not its result. Same reference is returned while [id] is unchanged. Useful when passing callbacks to memoized children (React.memo) to prevent unnecessary re-renders.',
  },
  {
    id: 142,
    category: 'react',
    concept: 'React.memo behavior',
    code: `const Child = React.memo(function Child({ name }) {
  console.log("Child render");
  return <span>{name}</span>;
});
// Parent re-renders but name prop unchanged.`,
    options: [
      'Child re-renders always',
      'Child skips re-render if props are shallow-equal',
      'Child unmounts and remounts',
      'Child throws error',
    ],
    answer: 1,
    explanation:
      'React.memo wraps a component and skips re-rendering if props are shallowly equal to the previous render. Parent can re-render without forcing Child to re-render when name has not changed.',
  },
  {
    id: 143,
    category: 'react',
    concept: 'Virtual DOM reconciliation',
    code: `// Old: <ul><li key="a">A</li><li key="b">B</li></ul>
// New: <ul><li key="b">B</li><li key="a">A</li></ul>
// What does React do?`,
    options: [
      'Destroy and recreate all <li> elements',
      'Reorder existing DOM nodes using keys',
      'Ignore the change',
      'Only update text content',
    ],
    answer: 1,
    explanation:
      'React diffs the virtual DOM trees using keys. Matching keys (a, b) are reused and reordered in the DOM — not destroyed. Without stable keys, React may recreate elements and lose internal state.',
  },
  {
    id: 144,
    category: 'react',
    concept: 'Event handler binding',
    code: `function Button() {
  const handleClick = () => console.log("clicked");
  return <button onClick={handleClick}>Go</button>;
}
// How is onClick attached in React?`,
    options: [
      'Inline HTML onclick attribute string',
      'Synthetic event listener on the root (delegation)',
      'Direct DOM addEventListener per element only',
      'Events do not bubble in React',
    ],
    answer: 1,
    explanation:
      'React 17+ attaches listeners to the root container, not document. Events bubble to root where React\'s SyntheticEvent system dispatches them. One listener per event type — efficient delegation pattern.',
  },
  {
    id: 145,
    category: 'react',
    concept: 'useContext',
    code: `const ThemeContext = createContext("light");
function Child() {
  const theme = useContext(ThemeContext);
  return <p>{theme}</p>;
}
// ThemeContext.Provider value="dark"
// What does Child render?`,
    options: ['"light"', '"dark"', 'undefined', 'null'],
    answer: 1,
    explanation:
      'useContext reads the nearest Provider value above in the tree. Provider value="dark" overrides the default "light". Child renders "dark" without prop drilling — ideal for theme, auth, locale.',
  },
  {
    id: 146,
    category: 'react',
    concept: 'useReducer',
    code: `function reducer(state, action) {
  switch (action.type) {
    case "inc": return state + 1;
    default: return state;
  }
}
const [count, dispatch] = useReducer(reducer, 0);
dispatch({ type: "inc" });
// count becomes?`,
    options: ['0', '1', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'useReducer manages state via a reducer function (state, action) => newState. dispatch({ type: "inc" }) calls reducer(0, action) which returns 1. Prefer useReducer for complex state logic or multiple sub-values.',
  },
  {
    id: 147,
    category: 'react',
    concept: 'useTransition (React 18+)',
    code: `const [isPending, startTransition] = useTransition();
startTransition(() => {
  setFilter(heavyValue);
});
// What is isPending during update?`,
    options: [
      'true while the transition update is pending',
      'always false',
      'true forever',
      'undefined',
    ],
    answer: 0,
    explanation:
      'useTransition marks state updates as non-urgent. isPending is true while React is processing the transition. UI stays responsive — urgent updates (typing) are not blocked by heavy re-renders.',
  },
  {
    id: 148,
    category: 'react',
    concept: 'useDeferredValue',
    code: `const [query, setQuery] = useState("");
const deferredQuery = useDeferredValue(query);
// User types fast. deferredQuery?`,
    options: [
      'Always equals query instantly',
      'Lags behind query — shows stale value during urgent updates',
      'Is always empty',
      'Throws error',
    ],
    answer: 1,
    explanation:
      'useDeferredValue defers updating a value until urgent renders finish. While typing fast, deferredQuery trails behind query. Useful for expensive list filtering without blocking the input.',
  },
  {
    id: 149,
    category: 'react',
    concept: 'useLayoutEffect vs useEffect',
    code: `// When to use useLayoutEffect?`,
    options: [
      'For all side effects — it is faster',
      'When you need to measure/mutate DOM before browser paint',
      'Only in class components',
      'Never — it is deprecated',
    ],
    answer: 1,
    explanation:
      'useLayoutEffect fires synchronously after DOM updates but before paint. Use for DOM measurements or layout changes that must happen before the user sees the screen. useEffect runs after paint — default for most effects.',
  },
  {
    id: 150,
    category: 'react',
    concept: 'Error Boundaries',
    code: `class ErrorBoundary extends React.Component {
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError
      ? <h1>Something went wrong</h1>
      : this.props.children;
  }
}
// What do Error Boundaries catch?`,
    options: [
      'Errors in event handlers',
      'Errors during rendering in child components',
      'Errors in async code',
      'All JavaScript errors globally',
    ],
    answer: 1,
    explanation:
      'Error Boundaries catch render errors, lifecycle errors, and constructor errors in children. They do NOT catch errors in event handlers, async code, or the boundary itself. Use for graceful fallback UI.',
  },
  {
    id: 151,
    category: 'react',
    concept: 'React Portals',
    code: `ReactDOM.createPortal(
  <Modal />,
  document.getElementById("modal-root")
);
// Where does Modal render in the DOM?`,
    options: [
      'Inside the parent component DOM node',
      'Inside #modal-root, outside parent hierarchy',
      'Only in virtual DOM, not real DOM',
      'At document.body always',
    ],
    answer: 1,
    explanation:
      'Portals render children into a different DOM node while keeping the same React tree (context, events still bubble in React tree). Modal appears in #modal-root — perfect for modals, tooltips, overlays.',
  },
  {
    id: 152,
    category: 'react',
    concept: 'Rules of Hooks',
    code: `// Which violates Rules of Hooks?`,
    options: [
      'useState at top level of function component',
      'useState inside an if block conditionally',
      'useEffect with dependency array',
      'Custom hook calling useState',
    ],
    answer: 1,
    explanation:
      'Hooks must be called at the top level — never inside conditions, loops, or nested functions. React relies on call order to match state to hooks. Conditional useState breaks this and causes bugs.',
  },
  {
    id: 153,
    category: 'react',
    concept: 'Custom hooks',
    code: `function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const inc = () => setCount(c => c + 1);
  return { count, inc };
}
// Custom hooks must start with?`,
    options: ['"get"', '"use"', '"hook"', 'Any name'],
    answer: 1,
    explanation:
      'Custom hooks must start with "use" so React\'s linter enforces Rules of Hooks. They extract reusable stateful logic — not a new feature, just a convention for sharing hook-based logic between components.',
  },
  {
    id: 154,
    category: 'react',
    concept: 'React.lazy + Suspense',
    code: `const LazyPage = React.lazy(() => import("./Page"));
<Suspense fallback={<Spinner />}>
  <LazyPage />
</Suspense>
// While Page loads, what shows?`,
    options: ['Nothing', '<Spinner />', 'Error', 'Blank white screen always'],
    answer: 1,
    explanation:
      'React.lazy code-splits a component — loads only when rendered. Suspense shows fallback while the import Promise resolves. After load, LazyPage renders. Core pattern for route-based code splitting.',
  },
  {
    id: 155,
    category: 'react',
    concept: 'useId hook',
    code: `const id = useId();
return <label htmlFor={id}>Name</label>;
// Why use useId instead of Math.random()?`,
    options: [
      'useId is faster',
      'useId generates stable, unique IDs across server and client (SSR-safe)',
      'Math.random is not allowed in React',
      'useId auto-fills the input',
    ],
    answer: 1,
    explanation:
      'useId generates unique IDs stable across server and client renders — avoiding hydration mismatches. Math.random() differs between server/client causing SSR bugs. Use for accessibility id/htmlFor pairs.',
  },
  {
    id: 156,
    category: 'react',
    concept: 'Prop drilling problem',
    code: `// Grandparent → Parent → Child all need user.
// Passing user through every level is called?`,
    options: ['Lifting state up', 'Prop drilling', 'Composition', 'Portaling'],
    answer: 1,
    explanation:
      'Prop drilling is passing props through many intermediate layers that do not use them. Fix with Context, composition (children), or state management (Zustand, Redux). Common senior-level architecture question.',
  },
  {
    id: 157,
    category: 'react',
    concept: 'key={index} anti-pattern',
    code: `{items.map((item, index) => (
  <Row key={index} data={item} />
))}
// List is reordered. Problem with key={index}?`,
    options: [
      'No problem — index is always fine',
      'React reuses wrong component instances — state bugs on reorder',
      'Index keys crash React',
      'Index keys prevent rendering',
    ],
    answer: 1,
    explanation:
      'Index keys change when list order changes. React matches by key and reuses wrong DOM/state — input values stick to wrong rows. Always use stable unique IDs (item.id) for dynamic lists.',
  },
  {
    id: 158,
    category: 'react',
    concept: 'useOptimistic (React 19)',
    code: `const [optimistic, addOptimistic] = useOptimistic(
  messages,
  (state, newMsg) => [...state, newMsg]
);
// Purpose of useOptimistic?`,
    options: [
      'Replace useState entirely',
      'Show optimistic UI immediately while async action completes',
      'Prevent all re-renders',
      'Cache API responses',
    ],
    answer: 1,
    explanation:
      'useOptimistic shows immediate UI feedback before the server confirms. User sees the message instantly; React reverts if the async action fails. Core React 19 pattern for snappy UX in forms and mutations.',
  },
  {
    id: 159,
    category: 'react',
    concept: 'useActionState (React 19)',
    code: `const [state, formAction, isPending] = useActionState(
  async (prev, formData) => { /* submit */ },
  initialState
);
// What is useActionState for?`,
    options: [
      'Local component state only',
      'Managing form submission state tied to a Server Action',
      'Replacing useReducer',
      'CSS animations',
    ],
    answer: 1,
    explanation:
      'useActionState (formerly useFormState) manages state across form submissions with async actions. Returns [state, action, isPending]. React 19 first-class pattern for forms with server mutations.',
  },
  {
    id: 160,
    category: 'react',
    concept: 'use() hook (React 19)',
    code: `function User({ userPromise }) {
  const user = use(userPromise);
  return <p>{user.name}</p>;
}
// How is use() different from useEffect?`,
    options: [
      'use() runs in useEffect only',
      'use() reads a Promise/Context during render — suspends until resolved',
      'use() is synchronous always',
      'use() replaces useState',
    ],
    answer: 1,
    explanation:
      'The use() hook reads promises and context during render. If the promise is pending, the component suspends (needs Suspense boundary). Unlike useEffect, it integrates async data directly into render flow — React 19 primitive.',
  },
  {
    id: 161,
    category: 'react',
    concept: 'Server Components (RSC)',
    code: `// "use client" vs default Server Component
// Server Component can?`,
    options: [
      'Use useState and useEffect',
      'Fetch data on server, send HTML — no JS bundle for that component',
      'Attach event listeners directly',
      'Access window and document',
    ],
    answer: 1,
    explanation:
      'Server Components render on the server only — zero client JS. They can async fetch directly. "use client" marks components needing hooks, events, browser APIs. Trending 2025-2026 architecture interview topic.',
  },
  {
    id: 162,
    category: 'react',
    concept: 'TanStack Query vs useEffect fetch',
    code: `// Fetching list data in 2026. Best practice?`,
    options: [
      'useEffect + fetch + useState always',
      'TanStack Query (or similar) for caching, dedup, loading/error states',
      'Global variable',
      'document.cookie',
    ],
    answer: 1,
    explanation:
      'useEffect for data fetching is now considered an anti-pattern. TanStack Query handles caching, background refetch, deduplication, and loading/error states. Interviewers expect you to know when NOT to use useEffect.',
  },
  {
    id: 163,
    category: 'react',
    concept: 'forwardRef',
    code: `const Input = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));
// Why forwardRef?`,
    options: [
      'To pass refs through wrapper components to DOM nodes',
      'To forward all props automatically',
      'To create two refs',
      'Deprecated in React 19',
    ],
    answer: 0,
    explanation:
      'forwardRef lets a parent pass a ref to a child\'s inner DOM element through a wrapper component. React 19 allows ref as a regular prop, but forwardRef remains common in existing codebases.',
  },
  {
    id: 164,
    category: 'react',
    concept: 'React Compiler (2025+)',
    code: `// React Compiler (Forget) automatically?`,
    options: [
      'Replaces useState',
      'Auto-memoizes components — reduces need for manual useMemo/useCallback',
      'Compiles JSX to HTML only',
      'Removes hooks',
    ],
    answer: 1,
    explanation:
      'The React Compiler analyzes components and auto-inserts memoization. Manual useMemo/useCallback become less necessary. Senior interviews now ask when the compiler helps vs when manual profiling is still needed.',
  },
  {
    id: 165,
    category: 'react',
    concept: 'dangerouslySetInnerHTML',
    code: `<div dangerouslySetInnerHTML={{ __html: userInput }} />
// Main security risk?`,
    options: [
      'Slow rendering',
      'XSS — malicious scripts in userInput execute in the browser',
      'Breaks virtual DOM',
      'Prevents CSS',
    ],
    answer: 1,
    explanation:
      'dangerouslySetInnerHTML injects raw HTML. Unsanitized user input can contain <script> tags — XSS attack. Always sanitize with DOMPurify or avoid entirely. The name is intentional warning.',
  },
  {
    id: 166,
    category: 'react',
    concept: 'Synthetic events',
    code: `function App() {
  const handleClick = (e) => {
    e.preventDefault();
    console.log(e.type);
  };
  return <a href="/" onClick={handleClick}>Link</a>;
}
// e is a?`,
    options: [
      'Native DOM Event',
      'React SyntheticEvent (wrapper around native event)',
      'String',
      'undefined',
    ],
    answer: 1,
    explanation:
      'React wraps native events in SyntheticEvent for cross-browser consistency and pooling (legacy). e.preventDefault() works like native. React 17+ attaches at root — events still bubble through React tree.',
  },
  {
    id: 167,
    category: 'react',
    concept: 'Component composition',
    code: `function Card({ children, footer }) {
  return (
    <div>
      <div className="body">{children}</div>
      {footer}
    </div>
  );
}
// Pattern advantage over props like title, body, footer?`,
    options: [
      'Faster rendering',
      'Flexible slots — pass any JSX without prop explosion',
      'Required for hooks',
      'Only works in class components',
    ],
    answer: 1,
    explanation:
      'Composition via children and named slots (footer) avoids prop drilling dozens of config props. Caller controls layout and content. Preferred over inheritance — "favor composition over configuration."',
  },
  {
    id: 168,
    category: 'react',
    concept: 'Infinite useEffect loop',
    code: `useEffect(() => {
  setCount(count + 1);
}, [count]);
// What happens?`,
    options: [
      'Runs once',
      'Infinite loop — effect updates count, retriggers effect',
      'Never runs',
      'Throws immediately',
    ],
    answer: 1,
    explanation:
      'Effect depends on count and updates count inside — each update retriggers the effect forever. Classic interview trap. Fix: remove count from deps, use functional update, or restructure logic.',
  },

  // Arrays & Methods
  {
    id: 200,
    category: 'arrays',
    concept: 'Array.map return',
    code: `const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
console.log(doubled);`,
    options: ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '6'],
    answer: 1,
    explanation:
      'map creates a new array by applying the callback to each element. 1*2=2, 2*2=4, 3*2=6. Original array is unchanged. map always returns an array of the same length.',
  },
  {
    id: 201,
    category: 'arrays',
    concept: 'Array.filter',
    code: `const nums = [1, 2, 3, 4, 5];
console.log(nums.filter(n => n % 2 === 0));`,
    options: ['[1, 3, 5]', '[2, 4]', '[1, 2, 3, 4, 5]', '[]'],
    answer: 1,
    explanation:
      'filter keeps elements where the callback returns true. 2 and 4 are even (n % 2 === 0). Returns new array [2, 4]. Does not mutate the original.',
  },
  {
    id: 202,
    category: 'arrays',
    concept: 'Array.reduce',
    code: `const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, n) => acc + n, 0);
console.log(sum);`,
    options: ['4', '10', '[1,2,3,4]', 'undefined'],
    answer: 1,
    explanation:
      'reduce accumulates a single value. acc starts at 0 (initial). 0+1=1, 1+2=3, 3+3=6, 6+4=10. Most versatile array method — sum, group, flatten, compose.',
  },
  {
    id: 203,
    category: 'arrays',
    concept: 'Array.sort mutates',
    code: `const arr = [3, 1, 2];
arr.sort();
console.log(arr);`,
    options: ['[3, 1, 2]', '[1, 2, 3]', '[1, 3, 2]', 'undefined'],
    answer: 1,
    explanation:
      'sort() sorts IN PLACE and returns the same array reference. Default sort converts to strings: [1, 2, 3]. For numbers use (a, b) => a - b. Interview trap: sort mutates original.',
  },
  {
    id: 204,
    category: 'arrays',
    concept: 'sort without compare (strings)',
    code: `console.log([10, 2, 1].sort());`,
    options: ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', '[2, 1, 10]'],
    answer: 1,
    explanation:
      'Default sort compares as strings. "1" < "10" < "2" lexicographically. Result [1, 10, 2] — not numeric order. Always pass (a, b) => a - b for numbers.',
  },
  {
    id: 205,
    category: 'arrays',
    concept: 'find vs filter',
    code: `const users = [{ id: 1 }, { id: 2 }];
const result = users.find(u => u.id === 2);
console.log(result);`,
    options: ['[{ id: 2 }]', '{ id: 2 }', '2', 'undefined'],
    answer: 1,
    explanation:
      'find returns the first matching element (or undefined). filter returns an array of all matches. Here find returns the object { id: 2 } directly — not wrapped in an array.',
  },
  {
    id: 206,
    category: 'arrays',
    concept: 'Array.flat',
    code: `console.log([1, [2, [3]]].flat(2));`,
    options: ['[1, 2, 3]', '[1, 2, [3]]', '[1, [2, 3]]', '6'],
    answer: 0,
    explanation:
      'flat(depth) flattens nested arrays. flat(2) flattens two levels: [2, [3]] becomes [2, 3]. Result [1, 2, 3]. Default flat() depth is 1.',
  },
  {
    id: 207,
    category: 'arrays',
    concept: 'Array.splice return',
    code: `const arr = [1, 2, 3, 4];
const removed = arr.splice(1, 2);
console.log(removed, arr);`,
    options: [
      '[2, 3] and [1, 4]',
      '[1, 4] and [2, 3]',
      '[2, 3] and [1, 2, 3, 4]',
      'undefined',
    ],
    answer: 0,
    explanation:
      'splice(start, deleteCount) mutates the array and returns removed elements. Removes 2 elements at index 1: [2, 3]. Remaining arr is [1, 4]. Unlike slice, splice mutates.',
  },
  {
    id: 208,
    category: 'arrays',
    concept: 'includes vs indexOf',
    code: `console.log([1, 2, NaN].includes(NaN));
console.log([1, 2, NaN].indexOf(NaN));`,
    options: [
      'true and -1',
      'false and -1',
      'true and 2',
      'false and 2',
    ],
    answer: 0,
    explanation:
      'includes uses SameValueZero equality — finds NaN correctly (true). indexOf uses strict === — NaN !== NaN so returns -1. Prefer includes for existence checks.',
  },
  {
    id: 209,
    category: 'arrays',
    concept: 'every vs some',
    code: `const nums = [2, 4, 6];
console.log(nums.every(n => n % 2 === 0));
console.log(nums.some(n => n > 5));`,
    options: [
      'true and true',
      'true and false',
      'false and true',
      'false and false',
    ],
    answer: 0,
    explanation:
      'every returns true if ALL elements pass the test — all even, so true. some returns true if ANY element passes — 6 > 5, so true. Short-circuit on first failure/success.',
  },
  {
    id: 210,
    category: 'arrays',
    concept: 'spread copy (shallow)',
    code: `const a = [1, [2]];
const b = [...a];
b[0] = 99;
b[1][0] = 99;
console.log(a[0], a[1][0]);`,
    options: ['99 and 99', '1 and 99', '1 and 2', '99 and 2'],
    answer: 1,
    explanation:
      'Spread creates a shallow copy. Top-level b[0] = 99 does not affect a[0] (still 1). Nested array [2] is shared by reference — b[1][0] = 99 mutates a[1][0] too.',
  },
  {
    id: 211,
    category: 'arrays',
    concept: 'Array.from',
    code: `console.log(Array.from("abc"));`,
    options: ['"abc"', '["abc"]', '["a", "b", "c"]', '{ a: 0, b: 1, c: 2 }'],
    answer: 2,
    explanation:
      'Array.from converts array-like or iterable to a real array. Strings are iterable — each character becomes an element. Result ["a", "b", "c"]. Also useful for NodeLists.',
  },
  {
    id: 212,
    category: 'arrays',
    concept: 'chaining map + filter + reduce',
    code: `const result = [1, 2, 3, 4]
  .filter(n => n % 2 === 0)
  .map(n => n * 10)
  .reduce((a, b) => a + b, 0);
console.log(result);`,
    options: ['10', '20', '60', '100'],
    answer: 2,
    explanation:
      'filter: [2, 4]. map: [20, 40]. reduce sum: 60. Method chaining is left-to-right. Very common interview pattern for data transformation pipelines.',
  },

  // Browser & DOM
  {
    id: 220,
    category: 'browser',
    concept: 'localStorage vs sessionStorage',
    code: `// Data in sessionStorage after tab closes?`,
    options: [
      'Persists forever',
      'Cleared when the tab/window closes',
      'Synced across all tabs',
      'Stored on server',
    ],
    answer: 1,
    explanation:
      'sessionStorage is per-tab and cleared when the tab closes. localStorage persists until explicitly cleared. Neither is sent to the server automatically — unlike cookies.',
  },
  {
    id: 221,
    category: 'browser',
    concept: 'Event bubbling',
    code: `// Click on <button> inside <div>.
// Both have click listeners.
// Default event phase order?`,
    options: [
      'div fires first (capturing)',
      'button fires first, then div (bubbling)',
      'Only button fires',
      'Random order',
    ],
    answer: 1,
    explanation:
      'Default listeners run in bubbling phase: innermost target first (button), then ancestors (div). Capturing phase runs top-down if third arg true. Most handlers use bubbling.',
  },
  {
    id: 222,
    category: 'browser',
    concept: 'event.target vs currentTarget',
    code: `div.addEventListener("click", (e) => {
  console.log(e.target, e.currentTarget);
});
// User clicks <button> inside <div>`,
    options: [
      'Both are the div',
      'target is button, currentTarget is div',
      'target is div, currentTarget is button',
      'Both are the button',
    ],
    answer: 1,
    explanation:
      'target is the element that triggered the event (button). currentTarget is the element the listener is attached to (div). Critical distinction for event delegation patterns.',
  },
  {
    id: 223,
    category: 'browser',
    concept: 'stopPropagation',
    code: `button.addEventListener("click", (e) => {
  e.stopPropagation();
});
// Click button. Parent div listener?`,
    options: [
      'Still fires',
      'Does not fire — bubbling stopped',
      'Fires twice',
      'Throws error',
    ],
    answer: 1,
    explanation:
      'stopPropagation() prevents the event from bubbling to parent elements. Parent div click handler will not run. Use stopPropagation for isolated interactions; prefer stopImmediatePropagation to block same-element listeners too.',
  },
  {
    id: 224,
    category: 'browser',
    concept: 'DOMContentLoaded vs load',
    code: `// Which fires first?`,
    options: [
      'load — when all images/stylesheets finish',
      'DOMContentLoaded — when HTML is parsed (before images)',
      'They fire simultaneously',
      'DOMContentLoaded fires after load',
    ],
    answer: 1,
    explanation:
      'DOMContentLoaded fires when HTML is fully parsed — scripts can run before images load. load fires when all resources (images, CSS) are complete. DOMContentLoaded is earlier.',
  },
  {
    id: 225,
    category: 'browser',
    concept: 'JSON.stringify undefined',
    code: `console.log(JSON.stringify({ a: 1, b: undefined, c: null }));`,
    options: [
      '{"a":1,"b":undefined,"c":null}',
      '{"a":1,"c":null}',
      '{"a":1,"b":null,"c":null}',
      'undefined',
    ],
    answer: 1,
    explanation:
      'JSON.stringify omits keys with undefined values. null is included as null. Functions and symbols are also omitted. Important when serializing state for APIs or localStorage.',
  },
  {
    id: 226,
    category: 'browser',
    concept: 'setTimeout minimum delay',
    code: `console.log("start");
setTimeout(() => console.log("timeout"), 0);
console.log("end");`,
    options: ['start timeout end', 'start end timeout', 'timeout start end', 'end start timeout'],
    answer: 1,
    explanation:
      'setTimeout(fn, 0) does not run immediately — it queues a macrotask. Sync code runs first: start, end. Then timeout callback runs. Minimum delay is ~4ms in browsers even with 0.',
  },
  {
    id: 227,
    category: 'browser',
    concept: 'Event delegation pattern',
    code: `// One listener on <ul> instead of each <li>.
// How does it identify which li was clicked?`,
    options: [
      'event.currentTarget',
      'event.target (check if matches li)',
      'event.bubbles only',
      'Cannot be done',
    ],
    answer: 1,
    explanation:
      'Event delegation attaches one listener on parent. event.target identifies the actual clicked element. Check event.target.matches("li") to handle specific children. Efficient for dynamic lists.',
  },
  {
    id: 228,
    category: 'browser',
    concept: 'Cookies vs localStorage',
    code: `// Cookie data is automatically?`,
    options: [
      'Never sent to server',
      'Sent with every HTTP request to matching domain',
      'Stored only in memory',
      'Limited to 10MB',
    ],
    answer: 1,
    explanation:
      'Cookies are sent with every HTTP request (Cookie header) — useful for auth sessions. localStorage stays client-side only, ~5MB limit. sessionStorage is per-tab. Choose based on server needs.',
  },
  {
    id: 229,
    category: 'browser',
    concept: 'requestAnimationFrame',
    code: `// requestAnimationFrame runs before?`,
    options: [
      'Any setTimeout',
      'The next browser repaint (~60fps)',
      'DOMContentLoaded',
      'Microtasks',
    ],
    answer: 1,
    explanation:
      'requestAnimationFrame schedules a callback before the next repaint — ideal for smooth animations. Runs after microtasks, synced to display refresh rate. Better than setTimeout for visual updates.',
  },

  // More trending JavaScript
  {
    id: 230,
    category: 'basics',
    concept: 'typeof function',
    code: `console.log(typeof function(){});`,
    options: ['"object"', '"function"', '"undefined"', '"callable"'],
    answer: 1,
    explanation:
      'Functions have their own typeof result: "function". This is a special case — functions are technically objects but typeof distinguishes them. Arrow functions also return "function".',
  },
  {
    id: 231,
    category: 'basics',
    concept: 'parseInt radix trap',
    code: `console.log(parseInt("08"));`,
    options: ['8', '0', 'NaN', 'undefined'],
    answer: 0,
    explanation:
      'Modern engines parse "08" as 8 (octal literal rule removed in ES5 strict). But parseInt("08", 8) returns NaN. Always pass radix 10: parseInt(str, 10) — classic interview caution.',
  },
  {
    id: 232,
    category: 'basics',
    concept: 'Object.is vs ===',
    code: `console.log(Object.is(NaN, NaN));
console.log(Object.is(-0, +0));`,
    options: ['true and true', 'true and false', 'false and true', 'false and false'],
    answer: 1,
    explanation:
      'Object.is is like === but fixes two cases: Object.is(NaN, NaN) is true, and Object.is(-0, +0) is false. Used internally by React for state comparison and Map keys.',
  },
  {
    id: 233,
    category: 'async',
    concept: 'Promise.all behavior',
    code: `Promise.all([
  Promise.resolve(1),
  Promise.reject("err"),
  Promise.resolve(3)
]).catch(e => console.log(e));`,
    options: ['1', '"err"', '[1, 3]', 'undefined'],
    answer: 1,
    explanation:
      'Promise.all fails fast — if any promise rejects, the whole thing rejects immediately with that reason. Logs "err". Use Promise.allSettled when you need all results regardless of failures.',
  },
  {
    id: 234,
    category: 'async',
    concept: 'Promise.allSettled',
    code: `const results = await Promise.allSettled([
  Promise.resolve(1),
  Promise.reject("fail"),
]);
// results[1].status?`,
    options: ['"resolved"', '"rejected"', 'undefined', 'throws'],
    answer: 1,
    explanation:
      'Promise.allSettled never rejects — each result has status "fulfilled" or "rejected". results[1] is { status: "rejected", reason: "fail" }. Ideal for batch operations where partial failure is OK.',
  },
  {
    id: 235,
    category: 'async',
    concept: 'Promise.race',
    code: `Promise.race([
  new Promise(r => setTimeout(() => r("slow"), 100)),
  Promise.resolve("fast")
]).then(console.log);`,
    options: ['"slow"', '"fast"', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'Promise.race resolves/rejects with the first settled promise. "fast" resolves immediately, "slow" takes 100ms. Output is "fast". Used for timeouts and competitive requests.',
  },
  {
    id: 236,
    category: 'async',
    concept: 'async function error',
    code: `async function foo() {
  throw new Error("oops");
}
foo().catch(e => console.log(e.message));`,
    options: ['"oops"', 'undefined', 'throws synchronously', 'Promise { pending }'],
    answer: 0,
    explanation:
      'throw inside async function rejects the returned Promise. .catch() handles it and logs "oops". Async errors become Promise rejections — always use try/catch or .catch().',
  },
  {
    id: 237,
    category: 'objects',
    concept: 'Object.assign shallow copy',
    code: `const a = { x: 1, nested: { y: 2 } };
const b = Object.assign({}, a);
b.nested.y = 99;
console.log(a.nested.y);`,
    options: ['2', '99', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'Object.assign does shallow copy. Top-level keys are copied, but nested objects share references. Mutating b.nested.y also changes a.nested.y. Use structuredClone() for deep copy.',
  },
  {
    id: 238,
    category: 'objects',
    concept: 'structuredClone (deep copy)',
    code: `const a = { nested: { val: 1 } };
const b = structuredClone(a);
b.nested.val = 99;
console.log(a.nested.val);`,
    options: ['1', '99', 'undefined', 'throws error'],
    answer: 0,
    explanation:
      'structuredClone creates a deep copy — nested objects are fully duplicated. Changing b.nested.val does not affect a.nested.val (stays 1). Modern alternative to JSON.parse(JSON.stringify()).',
  },
  {
    id: 239,
    category: 'objects',
    concept: 'for...in vs for...of',
    code: `const arr = ["a", "b"];
// for (const x in arr) console.log(x);
// What does for...in log?`,
    options: ['"a", "b"', '"0", "1"', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'for...in iterates enumerable property KEYS (indices "0", "1" for arrays). for...of iterates VALUES ("a", "b"). Never use for...in on arrays — use for...of or forEach.',
  },
  {
    id: 240,
    category: 'objects',
    concept: 'Class extends',
    code: `class Animal {
  speak() { return "sound"; }
}
class Dog extends Animal {
  speak() { return "bark"; }
}
console.log(new Dog().speak());`,
    options: ['"sound"', '"bark"', 'undefined', 'throws error'],
    answer: 1,
    explanation:
      'extends sets up prototype inheritance. Dog overrides speak(). new Dog().speak() uses Dog\'s method — "bark". super.speak() would call Animal\'s version. ES6 class syntax over prototypes.',
  },
  {
    id: 241,
    category: 'this',
    concept: 'new keyword binding',
    code: `function Person(name) {
  this.name = name;
}
const p = new Person("Alice");
console.log(p.name);`,
    options: ['"Alice"', 'undefined', 'null', 'throws error'],
    answer: 0,
    explanation:
      'new creates an object, sets this to that object, runs the constructor, returns the object. this.name = "Alice" sets p.name. new is how this gets bound in constructor functions.',
  },
  {
    id: 242,
    category: 'this',
    concept: 'apply() method',
    code: `function sum(a, b) {
  return this.base + a + b;
}
console.log(sum.apply({ base: 10 }, [1, 2]));`,
    options: ['3', '13', '10', 'undefined'],
    answer: 1,
    explanation:
      'apply() calls a function with this set to first arg and arguments as array. this.base = 10, a = 1, b = 2. Returns 10 + 1 + 2 = 13. call() is same but args listed individually.',
  },
  {
    id: 243,
    category: 'hoisting',
    concept: 'Class hoisting (TDZ)',
    code: `const p = new Person("Bob");
class Person {
  constructor(name) { this.name = name; }
}`,
    options: ['Works — logs "Bob"', 'undefined', 'throws ReferenceError', 'throws TypeError'],
    answer: 2,
    explanation:
      'Classes are hoisted but in the Temporal Dead Zone like let/const. Cannot use Person before the class declaration. new Person() before class line throws ReferenceError.',
  },
  {
    id: 244,
    category: 'closures',
    concept: 'Module pattern',
    code: `const counter = (function () {
  let count = 0;
  return {
    inc() { return ++count; },
    get() { return count; }
  };
})();
console.log(counter.inc(), counter.get());`,
    options: ['0 and 0', '1 and 1', '1 and 0', 'undefined'],
    answer: 1,
    explanation:
      'Module pattern uses IIFE + closure to create private state (count). Only inc() and get() are exposed. inc() returns 1, get() returns 1. count is inaccessible from outside — encapsulation before ES modules.',
  },

  {
    id: 300,
    category: 'hoisting',
    concept: 'var hoisting (two logs)',
    code: `console.log(a);
var a = 10;
console.log(a);`,
    options: ["undefined then 10","10 then 10","ReferenceError","null then 10"],
    answer: 0,
    explanation: 'var is hoisted and initialized as undefined. First log prints undefined. After assignment, second log prints 10.',
  },
  {
    id: 301,
    category: 'hoisting',
    concept: 'const TDZ',
    code: `console.log(a);

const a = 20;`,
    options: ["20","undefined","ReferenceError","null"],
    answer: 2,
    explanation: 'const is hoisted into the Temporal Dead Zone. Accessing a before const a = 20 throws ReferenceError — same TDZ behavior as let.',
  },
  {
    id: 302,
    category: 'hoisting',
    concept: 'var shadowing in function',
    code: `var x = 10;

function test() {
    var x = 20;
    console.log(x);
}

test();

console.log(x);`,
    options: ["20 then 10","10 then 20","20 then 20","10 then 10"],
    answer: 0,
    explanation: 'Local var x = 20 shadows global x inside test(). test() logs 20. Global x remains 10.',
  },
  {
    id: 303,
    category: 'hoisting',
    concept: 'var ignores block scope',
    code: `{
    var x = 10;
}

console.log(x);`,
    options: ["10","undefined","ReferenceError","null"],
    answer: 0,
    explanation: 'var is function-scoped, not block-scoped. x declared inside { } leaks to outer scope. console.log(x) prints 10.',
  },
  {
    id: 304,
    category: 'objects',
    concept: 'Object reference mutation',
    code: `let obj1 = {
    name: "John"
};

let obj2 = obj1;

obj2.name = "Peter";

console.log(obj1.name);`,
    options: ["\"John\"","\"Peter\"","undefined","throws error"],
    answer: 1,
    explanation: 'obj2 = obj1 copies the reference. Both point to the same object. Mutating obj2.name changes obj1.name to "Peter".',
  },
  {
    id: 305,
    category: 'objects',
    concept: 'Spread shallow copy (object)',
    code: `let obj1 = {
    name: "John"
};

let obj2 = {
    ...obj1
};

obj2.name = "Peter";

console.log(obj1.name);`,
    options: ["\"John\"","\"Peter\"","undefined","throws error"],
    answer: 0,
    explanation: 'Spread creates a shallow copy at the top level. Changing obj2.name does not affect obj1.name — they are separate objects for top-level keys.',
  },
  {
    id: 306,
    category: 'objects',
    concept: 'Nested spread shallow copy',
    code: `let obj1 = {
  user: {
    name: "John"
  }
};

let obj2 = { ...obj1 };

obj2.user.name = "Peter";

console.log(obj1.user.name);`,
    options: ["\"John\"","\"Peter\"","undefined","throws error"],
    answer: 1,
    explanation: 'Spread is shallow — nested user object is shared by reference. Changing obj2.user.name also mutates obj1.user.name to "Peter".',
  },
  {
    id: 307,
    category: 'basics',
    concept: 'NaN loose and strict equality',
    code: `console.log(NaN == NaN);
console.log(NaN === NaN);`,
    options: ["true then true","false then false","true then false","false then true"],
    answer: 1,
    explanation: 'NaN is never equal to itself with == or ===. Both comparisons return false. Use Number.isNaN() to check for NaN.',
  },
  {
    id: 308,
    category: 'basics',
    concept: 'Truthy and falsy values',
    code: `console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(""));
console.log(Boolean(0));
console.log(Boolean(1));`,
    options: ["all true","true true false false true","false false false false true","true false true false true"],
    answer: 1,
    explanation: 'Falsy: false, 0, "", null, undefined, NaN. [] and {} are truthy. Output: true, true, false, false, true.',
  },
  {
    id: 309,
    category: 'basics',
    concept: 'String concatenation with +',
    code: `console.log(1 + "2");
console.log("1" + 2);
console.log(1 + 2 + "3");
console.log("1" + 2 + 3);`,
    options: ["12, 12, 33, 123","3, 3, 33, 6","12, 12, 123, 123","3, 12, 33, 123"],
    answer: 0,
    explanation: 'If any operand is a string, + concatenates. 1+"2"="12", "1"+2="12", (1+2)+"3"="33", "1"+2+3="123" left-to-right.',
  },
  {
    id: 310,
    category: 'basics',
    concept: 'parseInt() behavior',
    code: `console.log(parseInt("10"));
console.log(parseInt("10px"));
console.log(parseInt("px10"));
console.log(parseInt("10.5"));`,
    options: ["10, 10, NaN, 10","10, NaN, NaN, 10","10, 10, NaN, 11","10, 10, 0, 10"],
    answer: 0,
    explanation: 'parseInt reads digits until invalid char. "10px"→10, "px10"→NaN, "10.5"→10 (stops at dot). Always pass radix 10 in production.',
  },
  {
    id: 311,
    category: 'basics',
    concept: 'Boolean to number coercion',
    code: `console.log(10 + true);
console.log(10 + false);`,
    options: ["11 and 10","10 and 10","true and false","NaN and 10"],
    answer: 0,
    explanation: 'In arithmetic, true coerces to 1 and false to 0. 10 + true = 11, 10 + false = 10.',
  },
  {
    id: 312,
    category: 'closures',
    concept: 'var in loop (setTimeout 1-3)',
    code: `for (var i = 1; i <= 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}`,
    options: ["1, 2, 3","4, 4, 4","3, 3, 3","undefined x3"],
    answer: 1,
    explanation: 'var is function-scoped — one shared i. Loop ends with i = 4. All three callbacks log 4.',
  },
  {
    id: 313,
    category: 'closures',
    concept: 'let in loop (setTimeout 1-3)',
    code: `for (let i = 1; i <= 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}`,
    options: ["1, 2, 3","4, 4, 4","3, 3, 3","0, 1, 2"],
    answer: 0,
    explanation: 'let creates a new binding per iteration. Each callback closes over its own i (1, 2, 3).',
  },
  {
    id: 314,
    category: 'closures',
    concept: 'Closure with console.log',
    code: `function outer() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const fn = outer();

fn();
fn();
fn();`,
    options: ["1, 2, 3","0, 1, 2","3, 3, 3","undefined"],
    answer: 0,
    explanation: 'Inner function closes over count. Each call increments and logs: 1, then 2, then 3.',
  },
  {
    id: 315,
    category: 'async',
    concept: 'Nested Promise microtasks',
    code: `console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });
});

console.log("D");`,
    options: ["A B C D","A D B C","A D C B","A B D C"],
    answer: 1,
    explanation: 'Sync: A, D. First microtask: B, queues nested C. Drain microtasks: C. Order: A, D, B, C.',
  },
  {
    id: 316,
    category: 'async',
    concept: 'Promise chain arithmetic',
    code: `Promise.resolve(5)
.then(value => value * 2)
.then(value => value + 5)
.then(console.log);`,
    options: ["5","10","15","undefined"],
    answer: 2,
    explanation: '5 → *2 = 10 → +5 = 15. Each .then receives the return value of the previous handler.',
  },
  {
    id: 317,
    category: 'this',
    concept: 'this in global scope (browser)',
    code: `console.log(this);`,
    options: ["Window object","undefined","null","globalThis only in Node"],
    answer: 0,
    explanation: 'In browser non-strict global scope, this refers to the window object. In ES modules, this is undefined at top level.',
  },
  {
    id: 318,
    category: 'this',
    concept: 'Regular function inside method',
    code: `const obj = {
    name: "John",

    show() {
        function test() {
            console.log(this.name);
        }

        test();
    }
};

obj.show();`,
    options: ["\"John\"","undefined","null","throws error"],
    answer: 1,
    explanation: 'test() is a regular function call — this is undefined in strict mode (modules). It does not inherit obj as this.',
  },
  {
    id: 319,
    category: 'this',
    concept: 'Arrow function inside method',
    code: `const obj = {
    name: "John",

    show() {
        const test = () => {
            console.log(this.name);
        };

        test();
    }
};

obj.show();`,
    options: ["\"John\"","undefined","null","throws error"],
    answer: 0,
    explanation: 'Arrow function inherits this from show(), where this is obj. test() logs obj.name = "John".',
  },
  {
    id: 320,
    category: 'this',
    concept: 'apply() with arguments',
    code: `const person = {
    name: "Peter"
};

function greet(age, city) {
    console.log(this.name, age, city);
}

greet.apply(person, [25, "Delhi"]);`,
    options: ["Peter 25 Delhi","undefined 25 Delhi","\"Peter\" only","throws error"],
    answer: 0,
    explanation: 'apply() sets this to person and passes [25, "Delhi"] as arguments. Output: Peter 25 Delhi.',
  },
  {
    id: 321,
    category: 'this',
    concept: 'Fix lost this with bind()',
    code: `const user = {
    name: "John",

    greet() {
        console.log(this.name);
    }
};

const fn = user.greet.bind(user);

fn();`,
    options: ["\"John\"","undefined","null","throws error"],
    answer: 0,
    explanation: 'bind(user) permanently sets this to user. fn() logs "John" even when called without object context.',
  },
  {
    id: 322,
    category: 'objects',
    concept: 'Constructor without new',
    code: `function Person(name) {
    this.name = name;
}

const p = Person("John");

console.log(p);`,
    options: ["{ name: \"John\" }","undefined","null","throws TypeError"],
    answer: 1,
    explanation: 'Without new, Person runs as a regular function and returns undefined (no explicit return). In sloppy mode this mutates global; p is still undefined.',
  },
  {
    id: 323,
    category: 'objects',
    concept: 'Prototype property lookup',
    code: `function Person() {}

Person.prototype.age = 25;

const p1 = new Person();

console.log(p1.age);`,
    options: ["25","undefined","null","throws error"],
    answer: 0,
    explanation: 'p1 has no own age property. JavaScript walks the prototype chain and finds Person.prototype.age = 25.',
  },
  {
    id: 324,
    category: 'objects',
    concept: 'Prototype vs own property',
    code: `function Person() {}

Person.prototype.age = 25;

const p1 = new Person();

p1.age = 30;

console.log(p1.age);
console.log(Person.prototype.age);`,
    options: ["30 and 25","25 and 25","30 and 30","25 and 30"],
    answer: 0,
    explanation: 'Own property p1.age = 30 shadows prototype. p1.age is 30; Person.prototype.age remains 25.',
  },
  {
    id: 325,
    category: 'objects',
    concept: 'instanceof operator',
    code: `function Person() {}

const p = new Person();

console.log(p instanceof Person);
console.log(p instanceof Object);`,
    options: ["true and true","true and false","false and true","false and false"],
    answer: 0,
    explanation: 'instanceof checks if constructor.prototype is in the object\'s prototype chain. p instanceof Person and Object are both true.',
  },
  {
    id: 326,
    category: 'objects',
    concept: 'Object.create() inheritance',
    code: `const person = {
    city: "Delhi"
};

const user = Object.create(person);

console.log(user.city);`,
    options: ["\"Delhi\"","undefined","null","throws error"],
    answer: 0,
    explanation: 'Object.create(person) sets person as user\'s prototype. user.city is inherited — logs "Delhi".',
  },
  {
    id: 327,
    category: 'objects',
    concept: 'Object.create() property override',
    code: `const person = {
    city: "Delhi"
};

const user = Object.create(person);

user.city = "Mumbai";

console.log(user.city);
console.log(person.city);`,
    options: ["Mumbai and Delhi","Mumbai and Mumbai","Delhi and Delhi","undefined and Delhi"],
    answer: 0,
    explanation: 'user.city = "Mumbai" creates an own property on user, shadowing inherited city. person.city stays "Delhi".',
  },
  {
    id: 328,
    category: 'objects',
    concept: 'Class inheritance',
    code: `class Animal {
    speak() {
        console.log("Animal");
    }
}

class Dog extends Animal {}

const d = new Dog();

d.speak();`,
    options: ["\"Animal\"","\"Dog\"","undefined","throws error"],
    answer: 0,
    explanation: 'Dog extends Animal and inherits speak(). d.speak() calls the parent method — logs "Animal".',
  },
  {
    id: 329,
    category: 'objects',
    concept: 'Method overriding in classes',
    code: `class Animal {
    speak() {
        console.log("Animal");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog");
    }
}

new Dog().speak();`,
    options: ["\"Animal\"","\"Dog\"","undefined","throws error"],
    answer: 1,
    explanation: 'Dog overrides speak(). new Dog().speak() uses the child method — logs "Dog".',
  },
  {
    id: 330,
    category: 'objects',
    concept: 'super() in constructor',
    code: `class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);
    }
}

const d = new Dog("Tom");

console.log(d.name);`,
    options: ["\"Tom\"","undefined","null","throws error"],
    answer: 0,
    explanation: 'super(name) calls Animal constructor, setting this.name = "Tom" on the Dog instance.',
  },
  {
    id: 331,
    category: 'objects',
    concept: 'Missing super() in derived class',
    code: `class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name) {
        this.name = name;
    }
}

new Dog("Tom");`,
    options: ["works fine","ReferenceError","TypeError","SyntaxError"],
    answer: 1,
    explanation: 'Derived class must call super() before using this. Accessing this.name before super() throws ReferenceError.',
  },
  {
    id: 332,
    category: 'objects',
    concept: 'Static methods',
    code: `class Person {
    static greet() {
        console.log("Hello");
    }
}

Person.greet();`,
    options: ["\"Hello\"","undefined","throws TypeError","throws ReferenceError"],
    answer: 0,
    explanation: 'Static methods belong to the class, not instances. Person.greet() logs "Hello".',
  },
  {
    id: 333,
    category: 'objects',
    concept: 'Static method on instance',
    code: `class Person {
    static greet() {
        console.log("Hello");
    }
}

const p = new Person();

p.greet();`,
    options: ["\"Hello\"","undefined","TypeError","ReferenceError"],
    answer: 2,
    explanation: 'Static methods are not on the instance prototype. p.greet is undefined — calling it throws TypeError.',
  },
  {
    id: 334,
    category: 'objects',
    concept: 'Getter in class',
    code: `class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }
}

const u = new User("John");

console.log(u.name);`,
    options: ["\"John\"","undefined","function","throws error"],
    answer: 0,
    explanation: 'get name() allows property-style access. u.name calls the getter and returns "John".',
  },
  {
    id: 335,
    category: 'objects',
    concept: 'Setter in class',
    code: `class User {
    constructor(name) {
        this._name = name;
    }

    set name(value) {
        this._name = value;
    }

    get name() {
        return this._name;
    }
}

const u = new User("John");

u.name = "Peter";

console.log(u.name);`,
    options: ["\"John\"","\"Peter\"","undefined","throws error"],
    answer: 1,
    explanation: 'Setter intercepts u.name = "Peter", updating _name. Getter returns "Peter".',
  },
  {
    id: 336,
    category: 'objects',
    concept: 'Private fields (#)',
    code: `class User {
    #password = "1234";

    show() {
        console.log(this.#password);
    }
}

const u = new User();

u.show();`,
    options: ["\"1234\"","undefined","TypeError","SyntaxError"],
    answer: 0,
    explanation: '#password is private — accessible only inside the class. u.show() logs "1234".',
  },
  {
    id: 337,
    category: 'objects',
    concept: 'Private field outside access',
    code: `class User {
    #password = "1234";
}

const u = new User();

console.log(u.#password);`,
    options: ["\"1234\"","undefined","TypeError","SyntaxError"],
    answer: 3,
    explanation: 'Accessing #password outside the class body is a SyntaxError at parse time — private fields are class-scoped.',
  },
  {
    id: 338,
    category: 'objects',
    concept: 'Array destructuring',
    code: `const arr = [10, 20, 30];

const [a, b, c] = arr;

console.log(a, b, c);`,
    options: ["10 20 30","30 20 10","undefined","throws error"],
    answer: 0,
    explanation: 'Array destructuring assigns by position: a=10, b=20, c=30.',
  },
  {
    id: 339,
    category: 'objects',
    concept: 'Skipping in destructuring',
    code: `const arr = [10, 20, 30, 40];

const [a, , c] = arr;

console.log(a, c);`,
    options: ["10 30","10 20","20 40","10 40"],
    answer: 0,
    explanation: 'Empty slot skips the second element. a=10, c=30.',
  },
  {
    id: 340,
    category: 'objects',
    concept: 'Default in array destructuring',
    code: `const arr = [10];

const [a, b = 100] = arr;

console.log(a, b);`,
    options: ["10 100","10 undefined","undefined 100","100 100"],
    answer: 0,
    explanation: 'b is undefined (no second element), so default 100 applies. Output: 10 100.',
  },
  {
    id: 341,
    category: 'objects',
    concept: 'Object destructuring',
    code: `const user = {
    name: "John",
    age: 25
};

const { name, age } = user;

console.log(name, age);`,
    options: ["John 25","\"John\" 25","undefined","throws error"],
    answer: 0,
    explanation: 'Object destructuring extracts properties by name. name="John", age=25.',
  },
  {
    id: 342,
    category: 'objects',
    concept: 'Renaming in destructuring',
    code: `const user = {
    name: "John"
};

const { name: username } = user;

console.log(username);`,
    options: ["\"John\"","John","undefined","name"],
    answer: 1,
    explanation: 'name: username renames the extracted property. username is "John".',
  },
  {
    id: 343,
    category: 'objects',
    concept: 'Rest in array destructuring',
    code: `const arr = [1, 2, 3, 4, 5];

const [a, ...rest] = arr;

console.log(a);
console.log(rest);`,
    options: ["1 and [2,3,4,5]","1 and [1,2,3,4,5]","[1,2] and [3,4,5]","throws error"],
    answer: 0,
    explanation: 'a gets first element 1. ...rest collects remaining [2, 3, 4, 5].',
  },
  {
    id: 344,
    category: 'objects',
    concept: 'Rest in object destructuring',
    code: `const user = {
    name: "John",
    age: 25,
    city: "Delhi"
};

const { name, ...details } = user;

console.log(details);`,
    options: ["{ age: 25, city: \"Delhi\" }","{ name: \"John\" }","undefined","throws error"],
    answer: 0,
    explanation: 'name is extracted; ...details collects remaining properties { age: 25, city: "Delhi" }.',
  },
  {
    id: 345,
    category: 'objects',
    concept: 'Spread in array',
    code: `const a = [1, 2];

const b = [...a, 3, 4];

console.log(b);`,
    options: ["[1, 2, 3, 4]","[1, 2]","[3, 4, 1, 2]","throws error"],
    answer: 0,
    explanation: 'Spread expands a into individual elements, then 3 and 4 are appended. Result [1, 2, 3, 4].',
  },
  {
    id: 346,
    category: 'objects',
    concept: 'Spread in object (override)',
    code: `const obj1 = {
    a: 1,
    b: 2
};

const obj2 = {
    ...obj1,
    b: 20,
    c: 30
};

console.log(obj2.b);`,
    options: ["2","20","30","undefined"],
    answer: 1,
    explanation: 'Spread copies a and b from obj1, then b: 20 overwrites. obj2.b is 20 (last wins).',
  },
  {
    id: 347,
    category: 'objects',
    concept: 'Default parameters',
    code: `function sum(a = 10, b = 20) {
    return a + b;
}

console.log(sum());
console.log(sum(5));
console.log(sum(5, 15));`,
    options: ["30, 25, 20","30, 15, 20","20, 25, 20","NaN, 25, 20"],
    answer: 0,
    explanation: 'sum() uses defaults 10+20=30. sum(5) gives 5+20=25. sum(5,15)=20.',
  },
  {
    id: 348,
    category: 'objects',
    concept: 'Default params: undefined vs null',
    code: `function test(a = 10) {
    console.log(a);
}

test(undefined);
test(null);`,
    options: ["10 then null","10 then 10","null then null","undefined then 10"],
    answer: 0,
    explanation: 'Defaults apply only for undefined. test(undefined) → 10. null is explicit, so test(null) → null.',
  },
  {
    id: 349,
    category: 'objects',
    concept: 'Optional chaining on method',
    code: `const user = {
    greet() {
        return "Hello";
    }
};

console.log(user.greet?.());
console.log(user.sayHi?.());`,
    options: ["Hello and undefined","Hello and null","undefined and undefined","throws error"],
    answer: 0,
    explanation: '?.() calls greet if it exists ("Hello"). sayHi does not exist — returns undefined without throwing.',
  },
  {
    id: 350,
    category: 'basics',
    concept: 'Nullish coalescing all cases',
    code: `console.log(null ?? "Default");
console.log(undefined ?? "Default");
console.log(0 ?? "Default");
console.log("" ?? "Default");`,
    options: ["Default, Default, 0, \"\"","Default, Default, Default, Default","null, undefined, 0, \"\"","Default only once"],
    answer: 0,
    explanation: '?? only replaces null/undefined. 0 and "" are kept. Output: Default, Default, 0, "".',
  },
  {
    id: 351,
    category: 'basics',
    concept: 'Logical OR all falsy cases',
    code: `console.log(null || "Default");
console.log(undefined || "Default");
console.log(0 || "Default");
console.log("" || "Default");
console.log(false || "Default");`,
    options: ["all \"Default\"","Default, Default, 0, \"\", false","mixed","none"],
    answer: 0,
    explanation: '|| returns first truthy value. All inputs are falsy, so each returns "Default".',
  },
  {
    id: 352,
    category: 'basics',
    concept: 'Logical AND behavior',
    code: `console.log(5 && 10);
console.log(0 && 10);
console.log(true && "Hello");
console.log(false && "Hello");`,
    options: ["10, 0, Hello, false","5, 0, true, false","true, false, Hello, false","10, 10, Hello, Hello"],
    answer: 0,
    explanation: '&& returns first falsy or last value. 5&&10→10, 0&&10→0, true&&"Hello"→"Hello", false&&"Hello"→false.',
  },
  {
    id: 353,
    category: 'basics',
    concept: 'Short-circuit OR assignment',
    code: `let a = 0;

let b = a || 100;

console.log(b);`,
    options: ["0","100","undefined","NaN"],
    answer: 1,
    explanation: '0 is falsy, so a || 100 evaluates to 100.',
  },
  {
    id: 354,
    category: 'basics',
    concept: 'Nullish assignment (??=)',
    code: `let x = null;

x ??= 100;

console.log(x);`,
    options: ["null","100","undefined","0"],
    answer: 1,
    explanation: '??= assigns only when value is null or undefined. x was null, becomes 100.',
  },
  {
    id: 355,
    category: 'basics',
    concept: 'Logical OR assignment (||=)',
    code: `let x = 0;

x ||= 50;

console.log(x);`,
    options: ["0","50","undefined","false"],
    answer: 1,
    explanation: '||= assigns when current value is falsy. 0 is falsy, x becomes 50.',
  },
  {
    id: 356,
    category: 'basics',
    concept: 'Logical AND assignment (&&=)',
    code: `let x = 10;

x &&= 20;

console.log(x);

let y = 0;

y &&= 50;

console.log(y);`,
    options: ["20 and 0","10 and 50","20 and 50","10 and 0"],
    answer: 0,
    explanation: '&&= assigns only if current value is truthy. x=10 (truthy)→20. y=0 (falsy)→stays 0.',
  },
  {
    id: 357,
    category: 'arrays',
    concept: 'map() does not mutate',
    code: `const arr = [1, 2, 3];

const result = arr.map(num => num * 2);

console.log(result);
console.log(arr);`,
    options: ["[2,4,6] and [1,2,3]","[2,4,6] and [2,4,6]","[1,2,3] and [1,2,3]","undefined"],
    answer: 0,
    explanation: 'map returns new array [2,4,6]. Original arr unchanged [1,2,3].',
  },
  {
    id: 358,
    category: 'arrays',
    concept: 'forEach() return value',
    code: `const arr = [1, 2, 3];

const result = arr.forEach(num => num * 2);

console.log(result);`,
    options: ["[2, 4, 6]","undefined","[1, 2, 3]","6"],
    answer: 1,
    explanation: 'forEach always returns undefined. Use map() when you need a new array.',
  },
  {
    id: 359,
    category: 'arrays',
    concept: 'find() first match',
    code: `const arr = [5, 10, 15, 20];

const result = arr.find(num => num > 10);

console.log(result);`,
    options: ["15","[15]","2","20"],
    answer: 0,
    explanation: 'find returns first element where num > 10. That is 15 (not 20).',
  },
  {
    id: 360,
    category: 'arrays',
    concept: 'findIndex()',
    code: `const arr = [5, 10, 15, 20];

const result = arr.findIndex(num => num > 10);

console.log(result);`,
    options: ["15","2","3","-1"],
    answer: 1,
    explanation: 'findIndex returns index of first match. 15 is at index 2.',
  },
  {
    id: 361,
    category: 'arrays',
    concept: 'sort() lexicographic default',
    code: `const arr = [100, 25, 5, 8];

arr.sort();

console.log(arr);`,
    options: ["[5, 8, 25, 100]","[100, 25, 5, 8]","[8, 5, 25, 100]","[100, 8, 25, 5]"],
    answer: 1,
    explanation: 'Default sort compares as strings: "100" < "25" < "5" < "8". Order unchanged [100, 25, 5, 8].',
  },
  {
    id: 362,
    category: 'arrays',
    concept: 'sort() numeric ascending',
    code: `const arr = [100, 25, 5, 8];

arr.sort((a, b) => a - b);

console.log(arr);`,
    options: ["[5, 8, 25, 100]","[100, 25, 5, 8]","[8, 5, 25, 100]","[100, 8, 25, 5]"],
    answer: 0,
    explanation: '(a, b) => a - b sorts numerically ascending: [5, 8, 25, 100].',
  },
  {
    id: 363,
    category: 'arrays',
    concept: 'sort() numeric descending',
    code: `const arr = [3, 1, 2];

arr.sort((a, b) => b - a);

console.log(arr);`,
    options: ["[3, 2, 1]","[1, 2, 3]","[2, 1, 3]","[3, 1, 2]"],
    answer: 0,
    explanation: 'b - a sorts descending: 3, 2, 1.',
  },
];

export function getQuestionsByCategory(category) {
  if (category === 'all') return questions;
  if (category === TEST_SERIES_KEY) return [];
  return questions.filter((q) => q.category === category);
}
