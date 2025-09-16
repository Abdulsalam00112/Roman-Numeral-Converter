const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

convertBtn.addEventListener("click", function () {
  const number = document.getElementById("number").value;

  if (number === "") {
   return output.textContent = "Please enter a valid number";
  } else if (number < 0 ) {
   return output.textContent = "Please enter a number greater than or equal to 1";
  } else if(number>3999){
  return output.textContent = "Please enter a number less than or equal to 3999"
  }

  const romanNumber = [
    {
      value: 1000,
      Symbol: "M",
    },
    { value: 900, Symbol: "CM" },
    { value: 500, Symbol: "D" },
    { value: 400, Symbol: "CD" },
    { value: 100, Symbol: "C" },
    { value: 90, Symbol: "XC" },
    { value: 50, Symbol: "L" },
    { value: 40, Symbol: "XL" },
    { value: 10, Symbol: "X" },
    { value: 9, Symbol: "IX" },
    { value: 5, Symbol: "V" },
    { value: 4, Symbol: "IV" },
    { value: 1, Symbol: "I" },
  ];

  let roman = "";
  let n = number;
  for (let i = 0; i < romanNumber.length; i++) {
    while (n >= romanNumber[i].value) {
      roman += romanNumber[i].Symbol;
      n -= romanNumber[i].value;
    }
  }
  output.textContent = roman;
});
