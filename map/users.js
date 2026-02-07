const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];

// Destructure the user objects, pass the properties to a arrow function
// Map the user objects to a new array with fullName and status
newUsers = users.map(({ firstName, lastName, points }) => ({
	fullName: `${firstName} ${lastName}`,
	status: points >= 100 ? "Premium" : "Standard"
}));

console.log(newUsers);