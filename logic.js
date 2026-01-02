
// console.log(1);

// console.log('abc');

// tester()

// setTimeout(() => {

//     console.log(2);

// }, 2000);

// console.log(3);

// function tester() {

//     console.log('4');

// }

// setTimeout(() => {

//     console.log('done');

//     tester();

// }, 100);

// /* 1 , abc , 4, 3 , done , 4 , 2 */

/*

Pending

Fulfilled

Rejected

*/

const my1stPromise = new Promise((resolve, reject) => {

    const input = prompt('Enter any number');

    if (input % 2 == 0) resolve('Promise resolved successfully');

    else reject('Promise rejected');

});

my1stPromise

    .then((success) => {

        console.log('Success: ', success);

    })

    .catch((err) => {

        console.log('Promise Err: ', err);

    });