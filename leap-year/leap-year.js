/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year! 

Read the instructions in the README.md file in this folder.
------------------------------ */
// loads the Moment.js library so we can use its date functions.
import moment from "moment";

// Get year from command line
// process.argv is the command line arguments array.
const year = process.argv[2];

// Check if year was entered by user 
if (!year) {
  console.log("Please enter a year. Example: node leapYear.js 2024");
  process.exit(1);
  // the program stops if user didnt give an input
}


// Use Moment.js to check if it is a leap year
const isLeap = moment([year]).isLeapYear();

// Output result- if statement to show the correct message.
if (isLeap) {
  console.log(`${year} is a leap year!`);
} else {
  console.log(`${year} is not a leap year!`);
}