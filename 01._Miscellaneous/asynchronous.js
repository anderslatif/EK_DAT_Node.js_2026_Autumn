// JavaScript is single-threaded, everything runs on a main thread

// potentially blocking operations
// database calls, network, filesystem, hardware, user input

// Solution 1: Callback function
// Problem: Callback hell / pyramid of doom

// Solution 2: Promises
// Promises are syntactic sugar and uses callbacks under the hood
//  Problem: Nesting / pyramid of doom again

// Solution 3: Async / Await
// Async / Await are syntactic sugar and uses promises under the hood
// Problem: Need to wrap in try/catch

// States: Pending, Fulfilled
                    // Resolved, Rejected

new Promise((resolve, reject) => {
    setTimeout(() => {
        try {
            throw "Oops";
            resolve("Everything went well");
        } catch {
            reject("Something went wrong");
        }
    }, 4000);
})
.then((data) => console.log(data))
.catch((errorMessage) => console.log(errorMessage));

/* assignment: create a promisified function called myPromise
 a promisified function is a function that returns a new Promise
 it should resolve and reject and give it 3 seconds before it completes
 thus simulating asynchronous behavior
 make it resolve as "Something Good" and/or reject as "Something Bad"
*/

function myPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                throw new Error("Something Bad");
                resolve("Something Good")
            } catch (error) {
                reject(error)
            }
        }, 3000);
    });
}

myPromise()
.then((successMessage) => console.log(successMessage))
.catch((errorMessage) => console.log(errorMessage));


function myFetch(url) {
    return new Promise((resolve, reject) => {
        resolve({
            json: () => new Promise((resolve, reject) => {
                resolve({ data: "DATA!!!" });
            })
        });
    });
}

// myFetch("url")
// .then((response) => response.json())
// .then((result) => console.log(result));

try {
    const message = await myPromise();
    console.log(message);
} catch (errorMessage) {
    console.log(errorMessage);
}

// IIFE
(async() => {
    const response = await myFetch();
    const result = response.json();
    console.log(result);
})();