const mongoose = require('mongoose')

const DataSchema = mongoose.Schema({
    name: {type: String, required: true, trim: true},
    email: {type: String, unique: true, required: true, lowercase: true},
    password: {type: String, required: true},
}, {
    versionKey: false,
    timestamps: true
})

const UserModel = mongoose.model("User", DataSchema)

module.exports = UserModel;