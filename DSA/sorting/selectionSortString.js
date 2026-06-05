function selectionSortString(str) {
    let arr = str.split(''); // Convert string to character array

    for (let i = 0; i < arr.length - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Swap characters if needed
        if (minIndex !== i) {
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }

    return arr.join(''); // Convert back to string
}

let result = selectionSortString("vaisakh");
console.log(result); // Output: "aahiksv"
