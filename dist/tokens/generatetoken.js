"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refresh = exports.access = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const access = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.ACCESS_SECRET, { expiresIn: "15m" });
};
exports.access = access;
const refresh = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.REFRESH_SECRET, { expiresIn: "7d" });
};
exports.refresh = refresh;
//# sourceMappingURL=generatetoken.js.map