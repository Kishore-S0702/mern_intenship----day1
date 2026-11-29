function bankAccount() {
    let balance = 1000;

    return {
        deposit: function(amount) {
            balance += amount;
            console.log("Deposited:", amount);
        },

        withdraw: function(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log("Withdrawn:", amount);
            } else {
                console.log("Insufficient balance");
            }
        },

        getBalance: function() {
            console.log("Balance:", balance);
        }
    };
}

const account = bankAccount();

account.getBalance();
account.deposit(500);
account.withdraw(200);
account.getBalance();