function confirmEnding(str, target) {
    return str.slice(-target.length) === target;
}
console.log("Bastian ends with n:", confirmEnding("Bastian", "n")); 
console.log(" Congratulation ends with on:", confirmEnding("Congratulation", "on")); 
console.log(" Connor ends with n:", confirmEnding("Connor", "n")); 
console.log(" Specification at the end:", confirmEnding("Walking on water and developing software from a specification are easy if both are frozen", "specification")); 
console.log(" New name ends with name:", confirmEnding("He has to give me a new name", "name")); 
console.log(" Open sesame ends with same:", confirmEnding("Open sesame", "same")); 
console.log(" Open sesame ends with sage:", confirmEnding("Open sesame", "sage")); 
console.log(" Open sesame ends with game:", confirmEnding("Open sesame", "game")); 
console.log(" World ends with mountain:", confirmEnding("If you want to save our world... withstand the nothing", "mountain")); 
console.log(" Abstraction ends with action:", confirmEnding("Abstraction", "action")); 