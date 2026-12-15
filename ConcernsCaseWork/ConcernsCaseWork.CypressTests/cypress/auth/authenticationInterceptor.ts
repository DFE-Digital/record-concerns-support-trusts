import { EnvUrl, EnvAuthKey, CaseworkerClaim, EnvUsername } from '../constants/cypressConstants';

export class AuthenticationInterceptor {
    register(params?: AuthenticationInterceptorParams) {
        cy.env([EnvAuthKey]).then((secrets) => {
            cy.intercept(
                {
                    url: Cypress.expose(EnvUrl) + '/**',
                    middleware: true,
                },
                (req) => {
                    // Set an auth header on every request made by the browser
                    req.headers = {
                        ...req.headers,
                        Authorization: `Bearer ${secrets[EnvAuthKey]}`,
                        'x-user-context-role-0': params?.role ? params.role : CaseworkerClaim,
                        'x-user-context-name': params?.username ? params.username : Cypress.expose(EnvUsername),
                    };
                }
            ).as('AuthInterceptor');
        });
    }
}

export type AuthenticationInterceptorParams = {
    role?: string;
    username?: string;
};
