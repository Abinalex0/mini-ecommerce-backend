function adminAuth(req,res,next){
    if(!req.session.adminId)
    {
          return res.status(401).json({ message: "Unauthorized: Admin login required" });
    }
    next();
}
module.exports=adminAuth;