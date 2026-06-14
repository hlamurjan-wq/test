// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
// solve:
function reverseString(str) {
    let reversed=""
    for (let i = str.length-1; i>=0; i--) {
        reversed+=str[i] 
    }
    return reversed
    
}
console.log(reverseString("javascript"))
// ----------------------------------------------------------------------------------------------------------------
// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
// solve:
function isPalindrome(str) {
    const reversed=str.split('').reverse('').join('')
    return str===reversed
    
}
console.log(isPalindrome("madam"))
console.log(isPalindrome("hello"))
// --------------------------------------------------------------------------------------------------------------------
// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.
// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
// solve:
function findMaxNumber(arr) {
    return Math.max(...arr)   
}
console.log(findMaxNumber([1, 5, 3, 9, 2]))
// -------------------------------------------------------------------------------------------------------------------------
// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
// solve:
function calculate(n) {
    let result=1
    for (let i = 1; i <= n; i++) {
        result=result*i  
    }
    return result
}
console.log(calculate(5))
// ----------------------------------------------------------------------------------------------------------------------------
// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
// solve:
 function isPrime(numb) {
    if (numb<2) {
        return false    
    }
    for (let i = 2; i <= Math.sqrt(numb); i++) {
        if (numb % i==0) {
            return false
        }
        else return true
    }
 }
console.log(isPrime(7))
console.log(isPrime(10))
// -----------------------------------------------------------------------------------------------------------------------
    
// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
// solve:
const array=[1, 2, 2, 3, 4, 4, 5]
const newArray=array.filter((item, index)=>{return array.indexOf(item) === index})
console.log(newArray)



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

let arry =[]
for (let i = 0; i <54; i++) {
    arry[i]=i+1
    
}
for (let i = 54; i <99 ; i++) {
    arry[i]=i+2
    
}

function miss(x) {
    let y
    for (let i = 0; i < x.length; i++) {
        if(x[i+1]-x[i]==2){
        y=x[i]+1 }
    }
return y
}


console.log(miss(arry))



// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
// solve:
function  capitalizeFirstLetter(letter) {
    return letter.split(' ').map(hello => hello.charAt(0).toUpperCase() + hello.slice(1).toLowerCase()).join(' ') 
}

console.log(capitalizeFirstLetter("hello word from javascript"))
// --------------------------------------------------------------------------------------------------------------------------------
// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function anagramCheck(string2,string3) {
    let str2=string2.split('').sort().join('')
    let str3=string3.split('').sort().join('')
    return str2==str3

}
console.log(anagramCheck("listen", "silent"))
console.log(anagramCheck("hello", "world"))




// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
// solve:
function splitArray(arr,size) {
    const result=[]
    for (let i = 0; i < array.length; i+=size) {
        const chunk=arr.slice(i,i+size)
        result.push(chunk)   
    }
    return result
    
}
console.log(splitArray([1, 2, 3, 4, 5, 6, 7], 3))
// -------------------------------------------------------------------------------------------------------------------------------------


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function firstPair(numbers, target) {
    const seen= new Set()
    for (let num of numbers){
        const complement= target - num
        if (seen.has(complement)){
            return[complement, num]
        }
        seen.add(num)
    }
    return null
}
console.log(firstPair([10, 5, 2, 7, 8, 3], 10))
// ---------------------------------------------------------------------------------------------------------------------
// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

const arr1=[1, 2, 3, 4, 5]
let rotated = arr1.slice(2).concat(arr1.slice(0,2))
    
console.log(rotated)
// ---------------------------------------------------------------------------------------------------------------------------
// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
const arr2= [1, 2, 3, 4]
const arr3= [3, 4, 5, 6]
let comm= arr2.filter(item=> arr3.includes(item))
console.log(comm)

// ---------------------------------------------------------------------------------------------------------------------------
// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
function getFrequency(str1) {
    let map={}
    for (let char of str1)
        if(map[char]!== undefined){
            map[char]=map[char]+1

        }
        else{
            map[char]=1

        }
    return map
    
}
console.log(getFrequency("hello"))
// ----------------------------------------------------------------------------------------------------------------------------------
// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

const arr5=[1, [2, 3], [4, [5, 6]]]
const arr6=arr5.flat(Infinity)
console.log(arr6)
// ---------------------------------------------------------------------------------------------------------------------------
// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function findTheLongest(sentence) {
    let words = sentence.split(" ")
    let theLongest = ""
    for (let word of words){
        if(word.length > theLongest.length){
            theLongest = word
        }
    }
    return theLongest   
}
console.log(findTheLongest("The quick brown fox jumped over the lazy dog"))


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function mostFrequent(arr7) {
    arr7.sort((a , b) => arr7.filter(v => v===b).length - arr7.filter(v => v===a).length)
    return arr7[0]
}
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]))
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']))
// ------------------------------------------------------------------------------------------------------------------------------
// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

let persons=[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
function bubbleSort(arr8) {
    let n=arr8.length
    for (let i = 0; i < n-1; i++) {
        for (let j = 0; j < n-i-j; j++) {
            if(arr8[j].age>arr8[j+1].age){
                let arr9= arr8[j]
                arr8[j]=arr8[j+1]
                arr8[j+1]=arr9
            }
        }
        
    }
 return arr8   
}
console.log(bubbleSort(persons))
// --------------------------------------------------------------------------------------------------------------------------------
// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function firstChar(string) {
    for(let char of string){
        if (string.indexOf(char)===string.lastIndexOf(char)){
            return char
        }
    }
  return null  
}
console.log(firstChar("swiss"))
console.log(firstChar("aabbcc"))


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function DifferenceOfTwoArrays(diff1,diff2) {
    let arr10=diff1.filter(item=>!diff2.includes(item))
    let arr11=diff2.filter(item=>!diff1.includes(item))
    return arr10.concat(arr11)
}
console.log(DifferenceOfTwoArrays([1, 2, 3], [3, 4, 5]))