// Function to return month name

function getMonthName(month) {

    let months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    if (month >= 1 && month <= 12) {
        return months[month - 1];
    }
    else {
        return "Invalid Month";
    }
}

module.exports = getMonthName;



