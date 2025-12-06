const { eq } = require("drizzle-orm")
const db = require("../db/connection")
const {userTable} = require("../model/user.model")


// ---------------------------------------------------- find User By Email
exports.findUserByEmail = async (clientEmail) =>{
    const [result] = await db.select().from(userTable).where(eq(userTable.email, clientEmail))
    return result
}




// ---------------------------------------------------- create user into database
exports.createUserIntoDatabase = async (clientUserName, clientEmail, hashedPassword) =>{

    const [result] = await db.insert(userTable).values({
        userName: clientUserName,
        email: clientEmail,
        password: hashedPassword
    }).returning()

    return result
}