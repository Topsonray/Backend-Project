function createBankaccount (initialBalance){
    let balance = initialBalance;

    return {
        deposit:(amount)=>{
            balance = balance + amount;
        console.log ("deposited ",amount," Current balance ",balance);
        },
        withdraw: (amount) => {
            if (amount > balance) {
                console.warn("insufficient fund");
            }else {
                balance = balance - amount;
                console.log("You withdraw:",amount," Your balance is: ",balance);
            }
        },
        checkBalance:() => {
            console.log ("your acccount baalance is: ", balance);
        }
    };

}

    
const firstBankaccount = createBankaccount(100);

firstBankaccount.deposit(6000);

firstBankaccount.withdraw(7000);
