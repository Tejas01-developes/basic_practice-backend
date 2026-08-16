import { NextFunction, Request, Response } from "express";
interface reqtype extends Request {
    id: string;
}
export declare const accessfilter: (req: reqtype, resp: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export {};
//# sourceMappingURL=accessfilter.d.ts.map