import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let posts = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


app.post("/save", (req, res) => {
  const title11 = req.body["title"];
  const message22 = req.body["message"];

  posts.push({ title: title11, message: message22 });

  res.redirect("/");
});

app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/post:num", (req, res) => {
  const post = posts[req.params.num - 1]; // arrays are 0-indexed

  if (!post) {
    return res.send("Post not found");
  }
  res.render("post1.ejs", { title1: post.title, message2: post.message, num: req.params.num });
});

//Above all is the javascript for writing saving posts

//doing update task
//Now we are doing how to update or edit the post

app.get("/edit:num", (req, res) => {
  const post = posts[req.params.num - 1];

  if (!post) {
    return res.send("Post not found");
  }

  res.render("edit.ejs", { num: req.params.num, title: post.title, message: post.message });
});


app.post("/edit:num", (req, res) => {
  const newTitle = req.body["title"];
  const newMessage = req.body["message"];

  posts[req.params.num - 1] = { title: newTitle, message: newMessage };

  res.redirect(`/post${req.params.num}`);
});

//Delete task
//Now doing how to delete post

app.get("/delete:num", (req, res) => {
  const index = req.params.num - 1;

  if (!posts[index]) {
    return res.send("Post not found");
  }

  posts.splice(index, 1); 

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
}); 
