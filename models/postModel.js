const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
 title: {type:String,required:true,trim:true,maxlength:150},
 author: {type:String,required:true,trim:true,maxlength:100},
 description: {type:String,required:true,trim:true,maxlength:10000}
},{timestamps:true});
module.exports = mongoose.model('postModel',postSchema);
