"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usercollection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const users = new mongoose_1.default.Schema({
    userid: {
        type: String,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    formCompleted: {
        type: Boolean,
        default: false
    }
});
exports.usercollection = mongoose_1.default.model("users", users);
//# sourceMappingURL=userschema.js.map