

function reverse(str){

    if(str.length==0) return "";



    return reverse(str.slice(1)) +str.charAt(0)
}


console.log(reverse("Vaisakh"));
