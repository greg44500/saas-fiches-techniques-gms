/**
 * Restrict only the public HTTP registration route. Invitation workflows
 * perform their own token/recipient checks and must remain independent.
 */
export const createPublicRegistrationGuard = (enabled) => (_req, res, next) => {
    if (enabled !== true) {
        return res.status(403).json({
            status: 'error',
            message: 'Les inscriptions sont actuellement réservées aux personnes invitées.',
        });
    }
    return next();
};
