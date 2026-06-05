//Remove consecutive duplicate messages from the same user,
// keeping only the first message of each same-user block.
//example
// [
//   { user: "A", text: "Hi" },
//   { user: "B", text: "Yo" }
// ]

let arr = [
  { user: "A", text: "Hi" },
  { user: "A", text: "Hi again" },
  { user: "B", text: "Yo" }
]

function dedupeMessages(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    // If this is the first message OR user changed
    if (i === 0 || arr[i].user !== arr[i - 1].user) {
      result.push(arr[i]);
    }
  }

  return result;
}


console.log(dedupeMessages(arr));
