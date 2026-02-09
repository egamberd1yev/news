const express = require("express");
  const fs = require("fs");
  const app = express()

  const title = process.argv[2];
  const desc = process.argv[3]

  if (title) {
    fs.readFile('./news.json', 'utf8', (err, data) => {
      let news = [];
      if(!err && data) news = JSON.parse(data)
      
      const newNews = {
        id: new Date().getMinutes(),
        title: title,
        desc: desc
      }

      news.push(newNews);

       const newData = JSON.stringify(newNews, null, 2)

      fs.writeFile('./news.json', newData, (writtenErr) => {
        if (writtenErr) {
          console.log("Xato yozilgan!")
          return;
        }

        console.log("Muvaffaqiyatli saqlandi");
        
      })
    })
  }

  app.get("/news", (req, res) => {
    fs.readFile("./news.json", "utf8", (err, data) => {
      if (err) return res.status(500).send("Faylni o'qishda xatolik")
      

      res.json(JSON.parse(data));
    })
  })
 
  app.listen(3000, () => {
    console.log("running on 3000 port");
  } )

  

  // app.get("/news/jahon", (req, res) => {
  //   fs.readFile("jahon.json", "utf8", (err, data) => {

  //     if (err) {
  //       res.send("Faylni o'qishda xatolik yuz berdi");
  //       return
  //     }

  //     const newArr = JSON.parse(data)

  //     res.json(newArr)
  //   })
  // } );

  //   app.get("/news/ozbek", (req, res) => {
  //   fs.readFile("ozbek.json", "utf8", (err, data) => {

  //     if (err) {
  //       res.send("Faylni o'qishda xatolik yuz berdi");
  //       return
  //     }

  //     const newArr = JSON.parse(data)

  //     res.json(newArr)
  //   })
  // } );

  // app.listen(3000, () => {console.log("running on 3000 port")})