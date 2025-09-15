import mongoose from "mongoose"
const EntrySchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: false,
        ref: 'User'
    },
    date: {
        type: Date,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Entry = mongoose.model('Entry', EntrySchema);
export default Entry;