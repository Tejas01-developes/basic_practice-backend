"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../controller/auth");
const route = express_1.default.Router();
route.post("/register", auth_1.registeruser);
route.post("/login", auth_1.loginuser);
exports.default = route;
//# sourceMappingURL=authroutes.js.map