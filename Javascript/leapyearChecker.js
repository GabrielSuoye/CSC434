function leapyearChecker() {
  const input = prompt("Which year?");

  if (input !== null && input.trim() !== "") {
    const year = Number(input);

    if ((year % 4 == 0 && year % 100 !== 0) || year % 400 == 0) {
      console.log(`${year} is a leap year`);
    } else {
      console.log(`${year} is not a leap year`);
    }
  } else {
    console.log("User cancelled the prompt.");
  }
}

leapyearChecker();
