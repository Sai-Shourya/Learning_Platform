
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema=new mongoose.Schema(
  {
    name:{
      type:String,
      required:true,
      trim:true,
    },

    email:{
      type: String,
      required:true,
      unique:true,
      lowercase:true,
      trim:true,
    },

    password:{
      type:String,
      required:true,
      minlength:6,
      select:false,
    },

    role:{
      type:String,
      enum:["student","teacher"],
      required:true,
    },

    avatarColor:{
      type:String,
      default:"#6C4CF1",
    },

    bio:{
      type:String,
      default:"",
    },

    title:{
      type:String,
      default:"",
    },

    learningGoal:{
      type:String,
      default:"",
    },

    joinedAt:{
      type:Date,
      default:Date.now,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save",async function(){
  if (!this.isModified("password")) 
    return
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password,salt)
})

userSchema.methods.comparePassword=async function (enteredPassword) {
  return bcrypt.compare(enteredPassword,this.password)
};

const User=mongoose.model("User", userSchema);

export default User;
