const Post = require('../models/postModel');
const fields = body => ({title:body.title,author:body.author,description:body.description});
exports.index = async (req,res)=>res.render('index',{posts:await Post.find().sort({createdAt:-1})});
exports.newForm = (req,res)=>res.render('form',{post:{},editing:false});
exports.create = async (req,res)=>{await Post.create(fields(req.body));res.redirect('/');};
exports.editForm = async (req,res)=>{const post=await Post.findById(req.params.id);if(!post)return res.sendStatus(404);res.render('form',{post,editing:true});};
exports.update = async (req,res)=>{const post=await Post.findByIdAndUpdate(req.params.id,fields(req.body),{runValidators:true});if(!post)return res.sendStatus(404);res.redirect('/');};
exports.remove = async (req,res)=>{const post=await Post.findByIdAndDelete(req.params.id);if(!post)return res.sendStatus(404);res.redirect('/');};
