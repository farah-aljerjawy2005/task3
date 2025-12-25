1////////////////////////////////////////////////////////
let x = 5;
function outer() {
    let x = 10;
    if (true) {
        let x = 20;
        console.log(x);
    }
    console.log(x);
}
outer();
console.log(x);




2////////////////////////////////////////////////////////
test();
function test() {
    console.log(a);
    var a = 10;
}



3/////////////////////////////////////////////////////////
console.log(0 || "JS" && null || "Done");



4//////////////////////////////////////////////////////////
const arr = [1, 2, 3];
const newArr = [...arr, 4];
console.log(newArr);


5////////////////////////////////////////////////////////////
function firstDuplicate(arr) {
    const seen = new Set();
    for (let num of arr) {
        if (seen.has(num)) return num;
        seen.add(num);
    }
    return null;
}
console.log(firstDuplicate([3,1,4,1,5]));



6////////////////////////////////////////////////////////////
function formatSentenece(str) {
    return str
    .split(" ")
    .filter(w => w)
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}
console.log(formatSentenece("Hello World Js"))



7/////////////////////////////////////////////////////////
function validateEmail(email) {
    return email.includes("@") &&
    (email.endsWith(".com") || email.endsWith(".net"));
}
console.log(validateEmail("test@gmail.com"));
console.log(validateEmail("test@gmail.org"));



8////////////////////////////////////////////////////////
function counter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const c1 = counter();
console.log(c1());
console.log(c1());



9///////////////////////////////////////////////////////
const nums = [7, 2, 5, 2, 9, 1, 5];
const result = [...new Set(nums)]
    .filter(n => n >= 5)
    .sort((a,b)=>a-b);
console.log(result);



10////////////////////////////////////////////////////////
function sumAll(...args) {
    return args
      .filter(a => typeof a === "number")
      .reduce((s, n) => s + n, 0);
}
console.log(sumAll(1,2,"a",3))



11//////////////////////////////////////////////////////////
function mostRepeated(str) {
    const map = {};
    str.toLowerCase().replace(/\s/g,"")
      .split("")
      .forEach(c => map[c] = (map[c] || 0) + 1);

      return Object.keys(map).reduce((a, b) => map[a] >= map[b] ? a : b
    ); 
}
console.log(mostRepeated("JavaScript is awesome"));



12///////////////////////////////////////////////////////////
function longestWord(str) {
    return str
        .trim()
        .split(/\s+/)
        .reduce((a, b) => a.length > b.length ? a : b);
}
console.log(longestWord("I Love JavaScript porgramming"));



15///////////////////////////////////////////////////////////
function reverseStr(str) {
    let res = "";
    for (let i = str.length - 1; i >= 0; i--) {
       res += str[i];
    }
    return res;
}
console.log(reverseStr("hello"));



16///////////////////////////////////////////////////////////
function maxDiff(arr) {
    let min = arr[0], max = arr[0];
    for (let n of arr) {
        if (n < min) min = n;
        if (n > max) max = n;
    }
    return max - min;  
}
console.log(maxDiff([5,1,9,3]));



17///////////////////////////////////////////////////////////
function evenOdd(arr) {
    return {
        even: arr.filter(n => n % 2 === 0),
        odd: arr.filter(n => n % 2 !==0)
    };
}
console.log(evenOdd([1,2,3,4,5]));



18/////////////////////////////////////////////////////////////
 x = 5;
console.log(x++);
console.log(++x);



19///////////////////////////////////////////////////////////
function strongPassword(p) {
    return p.length >= 8 &&
      /[A-Z]/.test(p) &&
      /[a-z]/.test(p) &&
      /[0-9]/.test(p) &&
      /[!@#$%^&*]/.test(p);
}
console.log(strongPassword("Aa1!abcd"));
console.log(strongPassword("password"));



20/////////////////////////////////////////////////////////
console.log('start');
setTimeout(() => console.log('Timeout 1'), 0)
Promise.resolve().then(() => console.log('Promise 1'));
console.log('End');