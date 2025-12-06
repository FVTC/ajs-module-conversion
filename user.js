// User management module

const createUser = (name, email, age) => {
    const createdAt = new Date()
    const isActive = true
    return { name, email, age, createdAt, isActive }
}

const getUserInfo = user => `${user.name} (${user.age}) - ${user.email}`

const updateAge = (user, newAge) => {
    user.age = newAge
    return user
}

const deactivateUser = user => {
    user.isActive = false
    return user
}

const getActiveStatus = user => user.isActive ? 'Active' : 'Inactive'

module.exports = {
    createUser,
    getUserInfo,
    updateAge,
    deactivateUser,
    getActiveStatus
}
