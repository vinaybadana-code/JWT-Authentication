 const jwt = require('jsonwebtoken')
 const authmiddleware = (req, res, next) => {

    
     try{
        const authHeader = req.headers.authorization;
        console.log(authHeader);
        
        const token = authHeader.split(" ")[1]

         if(!token){
              return res.send('un-authorized request')
             }   
    
        const decode = jwt.verify(
                 token,
                 process.env.JWT_SECRET
             )
            req.user=decode
    
         }catch(err){
            return res.send('un-Authorized user')
         }

    next();
};

module.exports = authmiddleware