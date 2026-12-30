const mongoose=require("mongoose");

const issueSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    category:{
        type:String,
        required:true,
        trim:true
    },
      priority: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium"
  },
    imageUrl:{
        type:String,
        default:""
    },
    status: {
  type: String,
  enum: ["Pending", "Assigned", "In Progress", "Resolved", "Rejected"],
  default: "Pending"
}
},{ timestamps: true })

module.exports = mongoose.model("Issue", issueSchema);