for (let i = 0; i <= 10; i++) {
    setTimeout(() => {
      console.log(i);
    }, i * 1000); // Delay increases by 1 second for each iteration
  }
  