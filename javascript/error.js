


try {
    let result = someFunction();  // This function may throw an error
  } catch (error) {
    console.log('An error occurred: ' + error.message);
  




//throw

function checkAge(age) {
    if (age < 18) {
      throw new Error('You must be 18 or older');
    } else {
      console.log('Access granted');
    }
  }
  
  try {
    checkAge(16);  // This will throw an error
  } catch (error) {
    console.log(error.message);  // Catch and handle the custom error
  }
  }