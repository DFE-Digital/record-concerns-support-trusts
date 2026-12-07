import { EnvApi, EnvUsername } from '../constants/cypressConstants';
import { ApiBase } from './apiBase';
import {
    ResponseWrapper,
    CreateCityTechnologyCollegeRequest,
    CreateCityTechnologyCollegeResponse,
    GetCityTechnologyCollegeResponse,
} from './apiDomain';
import { CaseBuilder } from './caseBuilder';

class CityTechnologyCollegeApi extends ApiBase {
    public post(request: CreateCityTechnologyCollegeRequest): Cypress.Chainable<CreateCityTechnologyCollegeResponse> {
        return this.request<CreateCityTechnologyCollegeResponse>({
            method: 'POST',
            url: Cypress.expose(EnvApi) + '/v2/citytechnologycolleges/',
            body: request,
        }).then((response) => {
            return response.body;
        });
    }

    public get(ukprn: string): Cypress.Chainable<GetCityTechnologyCollegeResponse> {
        return this.request<GetCityTechnologyCollegeResponse>({
            method: 'GET',
            url: Cypress.expose(EnvApi) + `/v2/citytechnologycolleges/ukprn/${ukprn}`,
            failOnStatusCode: false,
        }).then((response) => {
            return response.body;
        });
    }
}

const cityTechnologyCollegeApi = new CityTechnologyCollegeApi();

export default cityTechnologyCollegeApi;
