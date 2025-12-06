const bcrypt = require('bcrypt');


// ------------------------------------------------------- create password hash
exports.createPasswordHashing = async (clientPassword) =>{
    const result = await bcrypt.hash(clientPassword, 10)
    return result
}




// ------------------------------------------------------- compare client password with hash password
exports.compareBcryptPassword = async (clientPassword, hashedPassword) =>{
    const result = await bcrypt.compare(clientPassword, hashedPassword)
    return result
}


