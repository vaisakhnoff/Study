
//Flatten the nested structure into a lookup map, 
// where keys are "id", "city", and "pin" at the top level.


let arr = {
  id: 10,
  address: {
    city: "Kochi",
    pin: 680123
  }
}


  function Flattens(arr){

      let result = {};
    

      for(let key in arr){
       const value  =arr[key]

       if(typeof(value) ==='object' && value!==null){

              for(let vv in value){
                result[vv] = value[vv]

              }
       }else{
             result[key] = value
       }
      };
      return result
  };
 
  console.log(Flattens(arr))


  //////////////////
  function flattenReduce(input) {
  return Object.keys(input).reduce((acc, key) => {
    const value = input[key];

    if (typeof value === "object" && value !== null) {
      // merge inner object into accumulator
      Object.keys(value).forEach(innerKey => {
        acc[innerKey] = value[innerKey];
      });
    } else {
      acc[key] = value;
    }

    return acc;
  }, {});
}

console.log(flattenReduce(arr));