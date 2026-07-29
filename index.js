// Task 1: Create the Profile
// Mixed-type array containing: Name, Age, Subscription Status, Location, Hobbies (Nested Array)
const userProfile = [
    "Alex Morgan",               // Index 0: User name (string)
    28,                          // Index 1: Age (number)
    true,                        // Index 2: Subscription status (boolean)
    "Seattle, WA",               // Index 3: User's location (string)
    ["Hiking", "Photography"]    // Index 4: User's hobbies (array of strings)
];

// Task 2: Access and Log Profile Details
// Log the user's name
console.log("User Name:", userProfile[0]);

// Log the second hobby from the hobbies array (using bracket notation for nested array)
console.log("Second Hobby:", userProfile[4][1]);

// Task 3: Modify the Profile
// Update the user's age
userProfile[1] = 29;

// Add a new hobby to the hobbies sub-array
userProfile[4].push("Cooking");

// Task 4: Display the Updated Profile
// Log the entire updated profile
console.log("Updated User Profile:", userProfile);