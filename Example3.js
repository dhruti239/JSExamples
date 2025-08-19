//let today=new Date();
//console.log("Date:", today);

let students=["valli", "lasya", "dhruti"];
/*console.log("Students:", students);
students.push("venkat");
console.log("Students:", students);
students.unshift("karthik");
console.log("Students:", students);
students.splice(2, 1, "aarshu");
console.log("Students:", students);*/


/*for(let student of students) {
    console.log(student);
}  


console.log("while loop-Roll numbers:")
let rn=237;
while(rn<=239) {
    console.log(rn);
    rn++;
}


console.log("do..whileloop-hostel floor:");
let floor=1;
do {
    console.log("Floor:", floor);
    floor++;
} while(floor<=3);
 
console.log("Round 4.7:", Math.round(4.7));    // 5
console.log("Round 4.3:", Math.round(4.3));    // 4
console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
console.log("Floor 4.9:", Math.floor(4.9));    // 4
console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
console.log("Absolute of -25:", Math.abs(-25)); // 25
console.log("2^3:", Math.pow(2, 3));           // 8
console.log("Square root of 49:", Math.sqrt(49)); // 7
*/

let studentMap=new Map();
studentMap.set("237",{name:"valli",dept:"AIML"}); 
studentMap.set("238",{name:"lasya",dept:"DS"});
studentMap.set("239",{name:"dhruti",dept:"CSE"});
console.log("Student 237:", studentMap.get("237"));
