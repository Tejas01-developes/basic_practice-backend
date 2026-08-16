"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginuser = exports.registeruser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const crypto_1 = __importDefault(require("crypto"));
const userschema_1 = require("../schemas/userschema");
const generatetoken_1 = require("../tokens/generatetoken");
const tokenschema_1 = require("../schemas/tokenschema");
const registeruser = async (req, resp) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return resp.status(400).json({ success: false, message: "no fields recived" });
    }
    const id = crypto_1.default.randomInt(10, 100);
    const userid = name + "_" + id;
    const hash = await bcrypt_1.default.hash(password, 11);
    try {
        await userschema_1.usercollection.create({ userid, name, email, password: hash });
        return resp.status(200).json({ success: true, message: "User registered" });
    }
    catch (err) {
        return resp.status(200).json({ success: false, message: "registration failed" });
    }
};
exports.registeruser = registeruser;
const loginuser = async (req, resp) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return resp.status(400).json({ success: false, message: "no fields recived" });
    }
    const res = await userschema_1.usercollection.findOne({ email: email });
    if (!res) {
        return resp.status(400).json({ success: false, message: "email is not registered" });
    }
    const compare = await bcrypt_1.default.compare(password, res.password);
    if (!compare) {
        return resp.status(400).json({ success: false, message: "Incorrect password" });
    }
    const id = res.userid;
    let acctoken = (0, generatetoken_1.access)(id);
    let refreshtoken;
    try {
        const tokres = await tokenschema_1.tokencollection.findOne({ userid: id });
        if (!tokres) {
            refreshtoken = (0, generatetoken_1.refresh)(id);
            const tokenid = crypto_1.default.randomUUID();
            await tokenschema_1.tokencollection.create({ token_id: tokenid, userid: id, token: refreshtoken, added_at: Date.now(), expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
        }
        const now = Date.now();
        const expireddate = tokres?.expired_at;
        console.log(expireddate);
        if (!expireddate || now > expireddate.getTime()) {
            refreshtoken = (0, generatetoken_1.refresh)(id);
            await tokenschema_1.tokencollection.updateOne({ userid: id }, { $set: { token: refreshtoken, added_at: Date.now(), expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } });
        }
        else {
            refreshtoken = tokres?.token;
        }
        resp.cookie("refresh", refreshtoken, {
            httpOnly: true,
            sameSite: "lax",
            secure: true,
            path: "/"
        });
        return resp.status(200).json({ success: true, message: "Login success", access: acctoken });
    }
    catch (err) {
        resp.status(400).json({ success: false, message: "login failed" });
    }
};
exports.loginuser = loginuser;
//# sourceMappingURL=auth.js.map