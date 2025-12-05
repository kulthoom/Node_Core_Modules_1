/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

//method 1
// var findKthPositive = function(arr, k) {
//     let missingArr = [];
//     for(let i = 1; i <= 1000 ; i++) {
//         if(! arr.includes(i)) {
//             missingArr.push(i);
//         }
//     }
//     console.log(missingArr);
//     return missingArr[k - 1];
//
// };

//method 2
var findKthPositive = function(arr, k) {
    let missingNumber = 0;
    let i = 1;

    do {
        if (!arr.includes(i)) {
            missingNumber++;
            if(missingNumber == k) {
                return i;
            }
        }
        i++;
    } while(true);
};

let arr = [1,2,3,4];
console.log(findKthPositive(arr, 2));