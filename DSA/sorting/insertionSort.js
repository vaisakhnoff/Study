function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];        // The value we want to position correctly
        let j = i - 1;

        // Shift elements of the sorted section to make space for key
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        // Insert the key at the correct spot
        arr[j + 1] = key;
    }

    return arr;
}

console.log(insertionSort([5, 2, 4, 6, 1, 3]));
