class BankAccount {
    #pin;

    constructor(pin, balance) {
        this.#pin = pin;
        this.balance = balance;
    }

    checkPin(pin) {
        return this.#pin === pin;
    }

    getBalance(pin) {
        if (this.checkPin(pin)) {
            return this.balance;
        } else {
            return "Incorrect PIN";
        }
    }
}

const account = new BankAccount(1234, 5000);

console.log(account.getBalance(1234));
console.log(account.getBalance(1111));