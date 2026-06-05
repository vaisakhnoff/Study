function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
  }
  
  greet("Alice");  // Output: Hello, Alice!
  greet();         // Output: Hello, Guest!
  