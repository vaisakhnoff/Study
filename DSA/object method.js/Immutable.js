// ✅ 1. Basic Immutability → Object.freeze()
let obj = {
    name: "Vaisakh",
    age: 22
};

Object.freeze(obj);

obj.name = "New Name";   // ❌ ignored
obj.city = "Kochi";      // ❌ not added
delete obj.age;          // ❌ not deleted

console.log(obj);


// 🧠 Key point
// Prevents modification, addition, deletion
// BUT ❗ only shallow immutability
// ⚠️ Problem (Shallow Freeze)



let obj = {
    user: {
        name: "Vaisakh"
    }
};

Object.freeze(obj);

obj.user.name = "Changed"; // ✅ still changes!


// 👉 Nested objects are not frozen

// ✅ 2. Deep Freeze (Real Interview Solution)


function deepFreeze(obj) {

    for (let key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            deepFreeze(obj[key]);
        }
    }

    return Object.freeze(obj);
}

// Test
let obj = {
    user: {
        name: "Vaisakh"
    }
};

deepFreeze(obj);

obj.user.name = "Changed"; // ❌ now blocked
console.log(obj);