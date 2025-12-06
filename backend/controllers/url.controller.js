const { nanoid } = require("nanoid") 
const db = require("../db/connection")
const {urlTable} = require("../model/url.model")
const {findUserByEmail} = require("../services/userTable.services")
const {createUrlData} = require("../services/urlTable.services")
const { eq } = require("drizzle-orm")

// ----------------------------------------------------   short url 
exports.shortUrlFunction = async (req, res) => {
    const {longUrl} = req.body
    if(!longUrl){
        return res.status(400).json({error: "URL is required"})
    }
    
    // generating shortID of 8 characters
    const shortID = nanoid(8)
    
    // getting user email from jwt
    const email = req.jwtpayload.userEmail
    
    // getting user data form database with the help of jwt email
    const user = await findUserByEmail(email)
    
    // inserting urls record into url database
    const urlData = await createUrlData(longUrl, shortID, user.id)

    return res.status(201).json({status: "success", message: "Short URL Created", data: urlData, shortURL: `http://localhost:9000/${shortID}`})
    
}





// ----------------------------------------------------   redirect url
exports.redirectFunction = async (req, res) => {
    const shortId = req.params.shortId

    const [entry] = await db.select().from(urlTable).where(eq(urlTable.shortID, shortId))
    if(!entry){
       return res.status(400).json({error: "URL is invalid"}) 
    }else{
        return res.redirect(entry.longUrl)
    }

}