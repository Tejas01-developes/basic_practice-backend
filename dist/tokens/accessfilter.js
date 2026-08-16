"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.accessfilter = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const accessfilter = (req, resp, next) => {
    const access = req.headers.authorization;
    const token = access?.split(" ")[1];
    if (!token) {
        return resp.status(400).json({ success: false, message: "access token is missing" });
    }
    try {
        const decode = jsonwebtoken_1.default.verify(token, process.env.ACCESS_SECRERT);
        req.id = decode.id;
        next();
    }
    catch (err) {
        console.log(err);
        return resp.status(400).json({ success: false, message: "access filter failed" });
    }
};
exports.accessfilter = accessfilter;
//# sourceMappingURL=accessfilter.js.map