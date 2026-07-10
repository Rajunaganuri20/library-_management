const mongoose = require("mongoose");
//create a function to ("connect MongoDB..")";
const connectDB=async () => {

}


await mongoose.connect(ProcessingInstruction.env.MONGO_URI):

console.log("MongoDB Connected Successfully");
console.log("Database:", mongoose.connection.name);
console.log("Host :",mongoose.connection.host);
}
catch{error} {
    
}