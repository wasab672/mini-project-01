function calcTotal(){
    var inputChargeRate = parseFloat(document.getElementById("charge_rate").value);
    var inputTimeSpent = parseFloat(document.getElementById("time_spent").value);
    var currencyType = document.getElementById("currency_type").value;
    var commissionType = document.getElementById("commission_type").value;
    var total = inputChargeRate * inputTimeSpent;
    document.getElementById("total").textContent = `Your price is ${total} ${currencyType} for ${commissionType}`;
    
}