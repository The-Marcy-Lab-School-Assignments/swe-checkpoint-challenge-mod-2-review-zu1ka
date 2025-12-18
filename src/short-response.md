# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. Composition: A house has rooms. Rooms are parts of a house, not a type of house.

2. Inheritance: A bicycle is a type of vehicle. It shares common vehicle characteristics like movement and transport.
3. Composition: A school has teachers. Teachers work at a school but are not a type of school.

4. Inheritance: A penguin is a bird. Even though penguins can’t fly, they still belong to the bird category.
5. Composition: An order has order items. Each item is part of the order but not a type of order.

6. Inheritance: A checking account is a type of bank account, with additional or specialized behavior.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making a property private helps protect the internal state of a class. It prevents outside code from directly reading or modifying that property, which enforces rules about how the data can change. This supports encapsulation, reduces bugs, and ensures the class’s data stays valid by forcing interactions to go through controlled methods.

b) Making books and checkedOut private makes sense because they represent the library’s internal state and should only be modified through controlled methods that enforce rules like properly checking books in and out, while the name property is simple identifying information that is safe to expose publicly. If books and checkedOut were public, outside code could directly add, remove, or modify items, leading to inconsistent states such as the same book being in both arrays, in neither array, or being removed without following the library’s logic, which would break encapsulation and make the class harder to maintain and debug.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The balance and transactions properties should be made private because they represent the internal financial state and history of the account. Allowing direct access lets outside code arbitrarily change the balance or erase transaction history, which breaks encapsulation, causes data to be inconsistent, and bypasses important business rules. The ownerName can remain public because it is a simple identifying information that does not affect account integrity.

b) Your rewritten class...

```js
class BankAccount {
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  getBalance() {
    return this.#balance;
  }

  getTransactions() {
    return [...this.#transactions];
  }

  deposit(amount) {
    if (amount <= 0) {
      return false;
    }

    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
    return true;
  }

  withdraw(amount) {
    if (amount <= 0) {
      return false;
    }

    if (amount > this.#balance) {
      return false;
    }

    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
    return true;
  }
}
```

c)The original withdraw method blindly subtracts the withdrawal amount from the balance without checking whether the account has sufficient funds, which allows the balance to become negative. In the rewritten class, I fixed this flaw by validating the withdrawal amount and preventing the transaction if the amount exceeds the current balance, ensuring the account’s state remains valid.
