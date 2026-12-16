import type { Request, Response, NextFunction } from "express";

import type { UserRole } from "../types/user-role";

export function authorize(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Autenticação necessária" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Acesso não permitido" });
    }

    return next();
  };
}
