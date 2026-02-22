const express = require('express');
const multer = require('multer')
const app = express();
const port = 8000

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + '-' + file.originalname)
  }
})
const uploaddd = multer({ storage: storage })

app.use(express.json())


// const uploadMiddleware = uploaddd.fields([{name: profile, maxCount:1}, {name: gallery, maxCount:8}])

app.post('/userlogin',uploaddd.array('avatar', 5), (req, res) => {
    res.send("Hello Express learner.")
})

app.listen(port, (req, res) => {
    console.log(`Server is running on ${port}.`);    
})



// const storage2 = multer.diskStorage({
//     destination: function(req, file, cb){
//         cb(null, "./uploads")
//     },
//     filename: function(req, file, cb){
//         const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
//         cb(uniqueSuffix + "-" + file.originalname)
//     }
// })

// const uploads = ({storage2: storage2})