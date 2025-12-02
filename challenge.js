let a = 10;

if (a < 10) {
  console.log(10);
} else if (a >= 10 && a <= 40) {
  console.log("10 To 40");
} else if (a > 40) {
  console.log("> 40");
} else {
  console.log("Unknown");
}

let st = "Elzero Web School";

if ((st.length * 2).toString() === "34") {
  console.log("Good");
}

if (st.toLowerCase().includes("w")) {
  console.log("Good");
}

if (typeof (st) === "string") {
  console.log("Good");
}

if (st.split(" ").filter(e => e === "Elzero").length === 1) {
  console.log("Good");
}
 console.log("Done");