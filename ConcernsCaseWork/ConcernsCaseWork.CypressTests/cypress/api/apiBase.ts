import { EnvApiKey, EnvUsername, CaseworkerClaim } from 'cypress/constants/cypressConstants';

export class ApiBase {
    protected request<T = any>(options: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<T>> {
        return cy.env([EnvApiKey]).then((secrets) => {
            return cy.request<T>({
                ...options,
                headers: {
                    ApiKey: secrets[EnvApiKey],
                    'Content-type': 'application/json',
                    'x-user-context-role-0': CaseworkerClaim,
                    'x-user-context-name': Cypress.expose(EnvUsername),
                },
            } as Partial<Cypress.RequestOptions>);
        });
    }
}
