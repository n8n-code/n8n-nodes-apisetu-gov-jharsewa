import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovJharsewaApi implements ICredentialType {
        name = 'N8nDevApisetuGovJharsewaApi';

        displayName = 'Apisetu Gov Jharsewa API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovJharsewa/apisetu-gov-jharsewa.svg', dark: 'file:../nodes/ApisetuGovJharsewa/apisetu-gov-jharsewa.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/jharsewa/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/jharsewa/v3',
                        description: 'The base URL of your Apisetu Gov Jharsewa API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
