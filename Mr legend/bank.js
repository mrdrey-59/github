class BankAccount {
    constructor(balance) {
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
    }

    withdraw(amount) {
        if (amount > this.balance) {
            throw new Error("Insufficient funds");
        }

        this.balance -= amount;
    }

    getBalance() {
        return this.balance;
    }
}

// Example
let account = new BankAccount(1000);

account.deposit(500);
console.log(account.getBalance()); // 1500

account.withdraw(300);
console.log(account.getBalance()); // 1200




// 2. Constructor + Methods — Book


class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.currentPage = 0;
    }

    readPages(n) {
        this.currentPage += n;

        if (this.currentPage > this.pages) {
            this.currentPage = this.pages;
        }
    }

    getProgress() {
        return (this.currentPage / this.pages) * 100;
    }
}

// Example
let book = new Book("Things Fall Apart", "Chinua Achebe", 200);

book.readPages(50);

console.log(book.currentPage); // 50
console.log(book.getProgress() + "%"); // 25%




// 3. Inheritance — Animal, Dog & Cat


class Animal {
    constructor(name) {
        this.name = name;
    }

    makeSound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof!");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Meow! Meow!");
    }
}

// Example
let dog = new Dog("Buddy");
let cat = new Cat("Milo");

console.log(dog.name);
dog.makeSound();

console.log(cat.name);
cat.makeSound();




