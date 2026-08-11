//task 1
const delay = (ms, value) =>
  new Promise(resolve => setTimeout(() => resolve(value), ms));

console.log("red");

delay(2000, "green")
  .then(light => {
    console.log(light);
    return delay(1000, "yellow");
  })
  .then(light => {
    console.log(light);
  });

  //task 2
  const delayWithError = (ms, value) =>
  new Promise((resolve, reject) => {
    if (value === "broken") {
      reject(new Error("Value is broken"));
    } else {
      setTimeout(() => resolve(value), ms);
    }
  });

console.log("red");

delayWithError(2000, "green")
  .then(light => {
    console.log(light);
    return delayWithError(1000, "broken");
  })
  .then(light => {
    console.log(light);
  })
  .catch(err => {
    console.log(err.message);
  });

  //task 3
  Promise.all([
  delay(1000, "Red"),
  delay(2000, "Yellow"),
  delay(1500, "Green")
])
  .then(results => {
    console.log(results);
  });