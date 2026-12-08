 

 const adminmiddleware = (req, res, next) => {

    if(req.user.role !== "admin"){
            return res.send("acess denide")
    }


    next();
}

module.exports = adminmiddleware;