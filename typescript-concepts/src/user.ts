interface UserM {
  readonly id: number; // ID should not be changed after creation
  name: string;
  email: string;
  isAdmin: boolean;
  phoneNumber?: string; // Optional property
}

const users: UserM[] = [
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
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
type UserUpdatePayload = Partial<UserM>;
const updatedData: UserUpdatePayload = {
  email: "new.email@example.com", // Valid
  // id: 3 // Also valid, but we only supply what needs updating
};

function printUser(user: UserM | null): void {
  // Guard clause: narrowing by checking if user is nullish
  if (!user) {
    console.log("❌ Error: No user data available.");
    return;
  }

  // From this point onward, TypeScript narrows the type strictly to 'User'
  console.log(`👤 User Profile: ${user.name} (${user.email})`);
  
  if (user.isAdmin) {
    console.log("🛡️ Access Level: Administrator");
  } else {
    console.log("👥 Access Level: Standard User");
  }
}
printUser(null);