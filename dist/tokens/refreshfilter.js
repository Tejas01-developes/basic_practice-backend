"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshfilter = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generatetoken_1 = require("./generatetoken");
const refreshfilter = (req, resp) => {
    const accesss = req.headers.authorization;
    const token = accesss?.split(" ")[1];
    if (!token) {
        return resp.status(400).json({ success: false, message: "access token is missing" });
    }
    try {
        const decode = jsonwebtoken_1.default.verify(token, process.env.REFRESH_SECRET);
        const accesstoken = (0, generatetoken_1.access)({ id: decode.id });
        return resp.status(200).json({ success: true, access: accesstoken });
    }
    catch (err) {
        console.log(err);
        return resp.status(400).json({ success: false, message: "access filter failed" });
    }
};
exports.refreshfilter = refreshfilter;
//# sourceMappingURL=refreshfilter.js.map