const st = "malayalam";

  const reversed = st.split('').reverse().join('');
  
  if(st==reversed){
      console.log("palindrome");
      
  }
  else{
      console.log("not palindrome")
  }