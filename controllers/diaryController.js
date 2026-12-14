const asyncHandler = require('express-async-handler');
const Diary = require('../models/diaryModel');

// 1. 일기 리스트 조회
const getAllDiaries = asyncHandler(async (req, res) => {
  const diaries = await Diary.find().sort({ createdAt: -1 });
  res.render('index', { diaries: diaries });
});

// 2. 일기 쓰기 화면
const addDiaryForm = (req, res) => {
  res.render('add');
};

// 3. 일기 쓰기 처리
const createDiary = asyncHandler(async (req, res) => {
  const { title, content, date } = req.body;
  if (!title || !content || !date) {
    return res.status(400).send('모든 항목을 입력해주세요.');
  }
  await Diary.create({ title, content, date });
  res.redirect('/diaries');
});

// 4. 일기 수정 화면
const getDiary = asyncHandler(async (req, res) => {
  const diary = await Diary.findById(req.params.id);
  res.render('update', { diary: diary });
});

// 5. 일기 수정 처리
const updateDiary = asyncHandler(async (req, res) => {
  const { title, content, date } = req.body;
  await Diary.findByIdAndUpdate(req.params.id, { title, content, date });
  res.redirect('/diaries');
});

// 6. 일기 삭제 처리
const deleteDiary = asyncHandler(async (req, res) => {
  await Diary.findByIdAndDelete(req.params.id);
  res.redirect('/diaries');
});

module.exports = {
  getAllDiaries,
  addDiaryForm,
  createDiary,
  getDiary,
  updateDiary,
  deleteDiary,
};