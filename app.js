const express = require('express');
const path = require('path');
const connectDB = require('./config/dbConnect');
const methodOverride = require('method-override');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get('/', (req, res) => {
  res.redirect('/diaries');
});

app.use(async (req, res, next) => {
  await connectDB();
  next();
});

app.use('/diaries', require('./routes/diaryRoutes'));

if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

module.exports = app;