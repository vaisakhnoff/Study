function countVowels(input) {
    // Define a regular expression to match vowels (case-insensitive)
    const vowels = /[aeiou]/gi;
  
    // Use the match() method to find all vowels and return their count
    const matches = input.match(vowels);
  
    // If matches is not null, return the length of matches, otherwise return 0
    return matches ? matches.length : 0;
    
  }
  const gg = "hshqwdhqwuqwduyudw"
  console.log(countVowels(gg))