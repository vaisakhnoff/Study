const flights = [600, 730, 900, 1100, 1400, 1800];

function findFlight(flights, target) {

    let left = 0;
    let right = flights.length - 1;
    let result = -1;

    while (left <= right) {

        let mid = Math.floor((left + right) / 2);

        // exact match
        if (flights[mid] === target) {
            return flights[mid];
        }

        // possible next closest flight
        if (flights[mid] > target) {
            result = flights[mid];
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return result;
}

console.log(findFlight(flights, 900)); // 900
console.log(findFlight(flights, 800)); // 900
console.log(findFlight(flights, 1500)); // 1800
console.log(findFlight(flights, 2000)); // -1