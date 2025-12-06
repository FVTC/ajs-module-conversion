
const {
    createUser,
    getUserInfo,
    updateAge,
    deactivateUser,
    getActiveStatus
} = require('./user.js')

console.log('--- User Management Module Demo ---\n')

// Create a new user
const user1 = createUser('Alice Johnson', 'alice@example.com', 28)
console.log('Created user:', getUserInfo(user1))
console.log('Status:', getActiveStatus(user1))

// Create another user
const user2 = createUser('Bob Smith', 'bob@example.com', 35)
console.log('\nCreated user:', getUserInfo(user2))
console.log('Status:', getActiveStatus(user2))

// Update user age
updateAge(user1, 29)
console.log('\nAfter birthday - Updated user:', getUserInfo(user1))

// Deactivate user
deactivateUser(user2)
console.log('Deactivated user:', getUserInfo(user2))
console.log('Status:', getActiveStatus(user2))
