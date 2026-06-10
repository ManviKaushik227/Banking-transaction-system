const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email already exists"],
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:[6,"Password should be of minimum length 6"],
        select:false
    },
    systemUser:{
        type:Boolean,
        default:false,
        immutable:true,
        select:false
    }
},{
    timestamps:true
})

userSchema.pre("save",async function(){
    if (!this.isModified("password")){  
        return;
    }
    const hash= await bcrypt.hash(this.password,10);
    this.password=hash;
    return 

})

userSchema.methods.comparePassword= async function(password){
    return await bcrypt.compare(password,this.password);

}


const userModel= mongoose.model("users",userSchema);

module.exports=userModel;