import multer from "multer";
//to save files : 2 options -> 1. Memory storage 2. disk storage
// We use disk storage because memory storage can become full and if a big file comes like video then problem.


const storage=multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "./public/temp")
    },
    filename: function(req, file, cb) {
       cb(null, file.originalname)
    }
}) 

export const upload = multer({
    storage,

})