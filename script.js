const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    let success = false;
    if (success) {
      resolve("data is featch");
    } else {
      reject("failed to featch data");
    }
  }, 2000);
});

fetchData
  .then((response) => {
    console.log("sucess", response);
  })

  .catch((error) => {
    console.log("error", error);
  });

//nested function
function length() {
  l = parseInt(prompt("enter your number"));
  breadth();
  function breadth() {
    b = parseInt(prompt("enter your breadth"));
  }
}
length();

function rectangle(l, b) {
  area = l * b;
  return area;
}
let res = rectangle(l, b);

console.log(res);
