// // Exercise 1
// //  1 
// let foods=["Beans","Fish","Egg","Rice","Bread"]
// console.log(foods)   
// //   2
// console.log(foods[0])
// //   3
// console.log(foods[4])
// //   4
// console.log(foods.length)
// //  5
// foods[1]="salmon"
// console.log(foods)
// //    6
// foods.push("chicken")
// console.log(foods)
// //    7
// foods.shift()
// console.log(foods)
// //    8
// console.log(foods)


//     // Exercise 2
//     // 1
// let numbers=[1,2,3,4,5,6,7,8,9,10]
// for (let i=0; i<numbers.length; i++){
//     console.log(numbers[i])
// }    
// //    2
// for (let i=0; i<numbers.length; i++){
//     if (numbers[i] % 2===0){
//         console.log(numbers[i])
//     }
// }
// //   3
// for (let i=0; i<numbers.length; i++){
//     if (numbers[i] % 2 !==0){
//          console.log(numbers[i])
//     }
// }
//     // 4
// let sum=0
// for (let i=0; i<numbers.length; i++){
//     sum=sum + numbers[i]
// }
// console.log(sum)


//     //  Exercise 3
     
// let names =["John","David","Michael","Sarah","Daniel"]

// let searchName="Sarah"
// let found=false

// for (let i = 0; i<names.lengtth; i++){
//     if (names[i]===searchName){
//         found=true;
//         break;
//     }
// }
// if (found){
//     console.log("Name found");
// } else{
//    console.log("Name not found");
//  }

//     Exercise 4

// let numbers=[10,-5,20,-3,8,-10,15,7];

// let positive=0
// let negative=0
// let zero=0
// let even=0
// let odd=0

// for (let i=0; i<numbers.length; i++){
//     if (numbers[i]>0){
//         positive++;
//     }
//     else{
//         zero++;
//     }

//     if (numbers[i] % 2 ===0){
//         even++
//     }
//     else{
//         odd++
//     }
// }
// console.log("Number of positive numbers",positive)
// console.log("Number of Negative numbers", negative)
// console.log("Zeros", zero)
// console.log("Even",even)
// console.log("Odd",odd)


// let numbers=[5,4,3,2,1]
// let ed=[]

// for (let k=numbers.length; k>=0; k--){
//        ed.push(numbers[k])
// }
// console.log(ed)




//  let mb=750
//  let tb= mb/ 1024 / 1024
//  console.log("750MB = "+ tb+ "...TB")

//  let tbValue= 6.98e-25
//  let bytes = tbValue * Math.pow(1024,4)
//  console.log("6.98 * 10^-10 TB = "+ bytes + "...bytes")

//  let bits= 8876
//  let nibbles= bits/4
//  console.log("8876 bits = "+ nibbles + "...nibbles")

//  let bits2 =3345
//  let bytes2 = bits2/8
//  console.log("3345 bits = " + bytes2 + "...bytes")

//  let mbValue= 9.76
//  let bytes3= mbValue * 1024 * 1024
// console.log("9.76 MB = "+ bytes3 + "...bytes")   

// let arrw=["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15"]
// console.log(arrw)

// arrw.push("16")
// console.log(arrw)

// arrw.slice(1)
// console.log(arrw)

























let cart=["Bread","Rice","Milk","Eggs","Beans","Garri","Fish"]
let choice;
do {
       choice=prompt(
              "SHOPPIN CART\n\n" +
              "1. View Cart\n" +
              "2. Add Item\n" +
              "3. Remove Item\n" +
              "4. Search for Item\n" +
              "5. Display Number of items\n" +
              "6. Exit\n\n" +
              "Enter your choice "
       );
       if (choice == "1"){
  console.log("Items in your cart");

  for (let i=0; i< cart.length; i++){
   console.log((i + 1)+ ". "+ cart[1]);
 }
}
else if (choice =="2"){
let item = promot("Enter the item you want to add:");
cart.push(item);
console.log(Item + " has been added to the cart.");
}
else if (choice =="3"){
let item= prompt("Enter the item you want to remove:");
let found=false;

 for(let i=0; i<cart.length; i++){
if (cart[1].toLowerCase()== item.toLowerCase()){
 cart.splice(i, 1);
found=true;

 console.log(Item + " has been removed from the cart.");
break;
}
}
 if (found ==false){
console.log("Item not found.");
}
}
 else if (choice =="4"){
let item = prompt("Enter the item you wan to search for:");
let found=false;

for (let i = 0; i<cart.length; i++){
       if (cart[i].toLowerCase() == item.toLowerCase()){
              found=true;
              break;
       }
}
if (found == true){
       console.log("Item found.");
}else {
       console.log("Item not found.")
}
}
else if (choice == "5") {
       console.log("Number of cart" + cart.length);
}
else if(choice =="6"){
       console.log("Thank you for using the shopping cart");
}
else{
       console.log("Invalid choice. Please try again.");
}
} while (choice != "6")





// let numbers = [1,2,2,3,4,4,5,5,5,6]
// let duplicate =[]
// for (let i=0; i<duplicate.length;i--i0--[]











// class BankAccount {
//     constructor(balance) {
//         this.balance = balance;
//     }

//     deposit(amount) {
//         this.balance += amount;
//     }

//     withdraw(amount) {
//         if (amount > this.balance) {
//             throw new Error("Insufficient funds");
//         }

//         this.balance -= amount;
//     }

//     getBalance() {
//         return this.balance;
//     }
// }

// let account = new BankAccount(1000);

// account.deposit(500);
// console.log("Balance:", account.getBalance());

// account.withdraw(300);
// console.log("Balance:", account.getBalance());


// // 2. BOOK CLASS

// class Book {
//     constructor(title, author, pages) {
//         this.title = title;
//         this.author = author;
//         this.pages = pages;
//         this.currentPage = 0;
//     }

//     readPages(n) {
//         this.currentPage += n;

//         if (this.currentPage > this.pages) {
//             this.currentPage = this.pages;
//         }
//     }

//     getProgress() {
//         return (this.currentPage / this.pages) * 100;
//     }
// }

// let book = new Book("Things Fall Apart", "Chinua Achebe", 200);

// book.readPages(50);

// console.log("Current Page:", book.currentPage);
// console.log("Progress:", book.getProgress() + "%");


// // 3. INHERITANCE

// class Animal {
//     constructor(name) {
//         this.name = name;
//     }

//     makeSound() {
//         console.log("Animal makes a sound");
//     }
// }

// class Dog extends Animal {
//     makeSound() {
//         console.log("Woof! Woof!");
//     }
// }

// class Cat extends Animal {
//     makeSound() {
//         console.log("Meow! Meow!");
//     }
// }

// let dog = new Dog("Buddy");
// let cat = new Cat("Milo");

// console.log("Dog's name:", dog.name);
// dog.makeSound();

// console.log("Cat's name:", cat.name);
// cat.makeSound();





 

// let x=5
// try{
//        y=x
// }catch(err){
//        console.log("This error was produced",err)
// }
// console.log("Hi")

// try{
// sayhello()
// }catch(err){
// console.log("ran into a problem")
// }
// console.log("Hi")

// try{
// throw new Error("How far")
// }catch(err){
//        console.log("ran into a problem ${err.message}")
// }
// console.log("Hi")
