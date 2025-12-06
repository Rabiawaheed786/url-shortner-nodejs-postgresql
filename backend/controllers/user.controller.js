const {createPasswordHashing, compareBcryptPassword} = require("../utils/bcrypt")
const {createUserIntoDatabase, findUserByEmail} = require("../services/userTable.services")
const {createJwtToken} = require("../utils/jwt")

// --------------------------------------  Signup
exports.signupFunction = async (req, res)=>{
try {
    const {userName, email, password} = req.body
    
    // find user into database
    const existingUser = await findUserByEmail(email)
    if(existingUser){
        res.status(400).json({error: "Account already exists with this email, you can login now"})
    }

    // password hashing
    const hashedPassword = await createPasswordHashing(password)

    // create user data into database
    const userCreated = await createUserIntoDatabase(userName, email, hashedPassword)

    return res.status(201).json({status: "success", message: "Account created", data: userCreated})

} catch (error) {
    return res.status(500).json({error: "Internal Server Error"})
}
}





// --------------------------------------  Login
exports.loginFunction = async (req, res)=>{
try {
   const {email, password} = req.body

    // find user into database    
   const user = await findUserByEmail(email)
    if(!user){
        return res.status(400).json({error: "Invalid Email"})
    }

    // password compare with bcrypt
    const isMatch = await compareBcryptPassword(password, user.password)
    if(!isMatch){
        return res.status(400).json({error: "Invalid Password"})
    }

    // create JWT payload
    const payload = {
        userId: user.id,
        userEmail: user.email
    }

    // create JWT token
    const token = createJwtToken(payload)

    // setting cookie for 7 day
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 *24 *60 *60 *1000 
    })

    return res.status(200).json({status: "success", message: "login successful", token: token})

} catch (error) {
    return res.status(500).json({error: "Internal Server Error", message: error})
}
}