"use strict";
const users = [
    {
        id: 1,
        name: "Sangam",
        email: "sangam@example.com",
        isAdmin: true,
    },
    {
        id: 2,
        name: "Raj",
        email: "raj@example.com",
        isAdmin: false,
        phoneNumber: "+123456789",
    },
];
function getProp(obj, key) {
    return obj[key];
}
const updatedData = {
    email: "new.email@example.com", // Valid
    // id: 3 // Also valid, but we only supply what needs updating
};
function printUser(user) {
    // Guard clause: narrowing by checking if user is nullish
    if (!user) {
        console.log("❌ Error: No user data available.");
        return;
    }
    // From this point onward, TypeScript narrows the type strictly to 'User'
    console.log(`👤 User Profile: ${user.name} (${user.email})`);
    if (user.isAdmin) {
        console.log("🛡️ Access Level: Administrator");
    }
    else {
        console.log("👥 Access Level: Standard User");
    }
}
printUser(null);
