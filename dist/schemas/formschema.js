"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.formcollection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const formschema = new mongoose_1.default.Schema({
    formid: {
        type: String,
        required: true,
        unique: true
    },
    phoneno: {
        type: Number,
        required: true,
        unique: true,
    },
    linkedinid: {
        type: String,
        required: true,
        unique: true
    },
    instaid: {
        type: String,
        required: true,
        unique: true
    },
    salary: {
        type: String,
        required: true
    }
});
exports.formcollection = mongoose_1.default.model("formdata", formschema);
//# sourceMappingURL=formschema.js.map