import jwt from 'jsonwebtoken'

// admin authentication middleware

const authUser = async (req, res, next) => {
    try {
        
        const {token} = req.headers
        if(!token){
            return res.status(401).json({ success: false, message: "Not Authorized. Please login again." })
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = token_decode.id
        next()

    } catch (error) {
        console.log(error)
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: "Session expired. Please login again." })
        }
        res.status(401).json({ success: false, message: error.message })        
    }
}

export default authUser