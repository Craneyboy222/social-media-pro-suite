import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

function checkRolePermission(role: string, action: string): boolean {
  return rolesPermissions[role]?.includes(action) ?? false;
}

export function rbacMiddleware(action: string) {
  return function (req: Request, res: Response, next: NextFunction) {
    const user = req.user; // Assume user is added to request by authentication middleware
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!checkRolePermission(user.role, action)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    next();
  };
}
