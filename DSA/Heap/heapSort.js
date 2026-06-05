function heapSort(arr) {
    const n = arr.length;

    // Step 1: Build Max Heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }

    // Step 2: Extract elements one by one from heap
    for (let i = n - 1; i > 0; i--) {
        // Swap root with the last element
        [arr[0], arr[i]] = [arr[i], arr[0]];
        // Heapify reduced heap
        heapify(arr, i, 0);
    }

    return arr;
}

// Max Heapify subtree rooted at index i
function heapify(arr, size, i) {
    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    if (left < size && arr[left] > arr[largest]) {
        largest = left;
    }

    if (right < size && arr[right] > arr[largest]) {
        largest = right;
    }

    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, size, largest);
    }
}
const arr = [4, 10, 3, 5, 1];
console.log(heapSort(arr)); // [1, 3, 4, 5, 10]
