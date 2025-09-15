

//დაწერეთ ფუნცქია რომელიც პარამეტრად მიიღებს სტრინგს და დააბრუნებს ამ
// სტირნგის აბრივიატურას მაგალითად getAbbr('John Doe') => "J.D"

/*

function getAbbr(name) {
    name = name.trim();
    if (name === "")
        return ""

    let parts = name.split(" ")

    let abbr = ""

    for (let i = 0; i < parts.length; i++) {
        if (parts[i] === "") continue
        abbr += parts[i][0].toUpperCase()
        if (i !== parts.length - 1)
            abbr += "."
    }
    return abbr
}
console.log(getAbbr("levan lomiashvili"))
console.log(getAbbr("dato diasamidze"))
console.log(getAbbr("donald trump"))


*/

// დაწერეთ ფუნცქია რომელიც არგუმენტად მიიღებს რიცხვს და დააბრუნებს ამ
// რიცხვების ჯამს მაგ: getSumOfDigit(123) => 6 ახსნა 1 + 2 + 3


/*
function getSumOfDigit(num) {
    let str = num.toString()
    let sum = 0

    for (let i = 0; i < str.length; i++) {
        sum = sum + Number(str[i])


    }

    return sum

}

console.log(getSumOfDigit(123))
console.log(getSumOfDigit(345))
console.log(getSumOfDigit(4567))
*/

//3) დაწერეთ ფუნქცია რომელიც პარამეტრად მიიღებს სტრინგს და წაშლის ამ სტრინგიდან
// ყველა გამეორებად ასოს. მაგ: removeDuplicates('banana') => 'ban'



/*
function removeDuplicates(str) {
    let result = ""

    for (let i = 0; i < str.length; i++) {
        const duplicates = str[i]

        if (result.indexOf(duplicates) === -1) {
            result += duplicates
        }

    }
    return result
}


console.log(removeDuplicates("banana"))
console.log(removeDuplicates("ananas"))
*/


//4) დაწერეთ ფუნქცია რომელიც წაშლის ყველა სფეისს სტრინგინდან მაგ:
//  removeSpaces('1 2 aab') => '12aab' უნდა გამოიტენოთ for ლუპი
/*
function removeSpaces(str) {
   let result = ""

   for (let i = 0; i < str.length; i++) {
       const spaces = str[i]
       if (spaces !== " ")
           result += spaces
   }
   return result

}

console.log(removeSpaces("1 2 aab"))
console.log(removeSpaces("D at o  2   3  "))
*/



//დაწერეთ ფუნცქია რომელიც მიიღებს წინადადებას და შემოაბრუნებს თითოეულ სიტყვას მაგ: 
// reverseEachWord('Hello World') => "olleH dlroW

function reverseEachWord(sentence) {
    let result = ""

    let words = sentence.split(" ")

    for (let i = 0; i < words.length; i++) {
        let word = words[i]
        let reversedword = ""

        for (let x = word.length - 1; x >= 0; x--) {
            reversedword += word[x]
        }

        result += reversedword

        if (i < words.length - 1) {
            result += " "
        }
    }


    return result
}
console.log(reverseEachWord("hello world"))
console.log(reverseEachWord("levan lomiashvili"))
console.log(reverseEachWord("dato diasamidze :("))
