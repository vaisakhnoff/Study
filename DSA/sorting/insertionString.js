function insertionSortString(str) {
    let arr = str.split(''); // Convert string to character array

    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;

        // Move characters that are greater than key to one position ahead
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }

    return arr.join(''); // Convert back to string
}

let result = insertionSortString("vaisakh");
console.log(result); // Output: "aahiksv"
