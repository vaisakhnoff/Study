// function* generator(){
//    for(let i=10;i>0;i--){
//     yield i;
//    }
// }
// const gen = generator();


// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);


function * generate(){
   for(let i = 0 ; i< 5; i++){
      yield i*2 ;
   }
}

  const gene = generate();

  console.log(gene.next().value);

  for(let value of gene){
   console.log(value);
   
  }
  