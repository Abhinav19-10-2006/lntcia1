function checkPatientStatus(name,age){
 if(age>=18){return name+" is an Adult.";}else{return name+" is a Minor.";}
}
console.log(checkPatientStatus("Abhinav",20));