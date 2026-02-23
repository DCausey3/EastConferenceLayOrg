import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { sendEmailFunc } from './functions/send-email/resource';
import * as iam from 'aws-cdk-lib/aws-iam';
import { RestApi, LambdaIntegration } from 'aws-cdk-lib/aws-apigateway';
//import { sendSMSFunc } from './functions/send-sms/resource';

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = defineBackend({
    auth,
    data,
    sendEmailFunc,
   // sendSMSFunc
});

// 1. Create the "Actual" URL (API Gateway)
const apiStack = backend.createStack('api-stack');
const myApi = new RestApi(apiStack, 'RestApi', {
    defaultCorsPreflightOptions: {
        allowOrigins: ['*'], // In prod, put your domain here
        allowMethods: ['POST'],
    },
});

// 2. Link the URL to your function
const integration = new LambdaIntegration(backend.sendEmailFunc.resources.lambda);
const items = myApi.root.addResource('handle'); // This makes the "/handle" part
items.addMethod('POST', integration);

// Grant SES send permissions to your Lambda
const sesPolicy = new iam.PolicyStatement({
    actions: ['ses:SendEmail', 'ses:SendRawEmail'],
    resources: ['*'], // Or restrict to your specific SES identity ARN
});


// const snsPolicy = new iam.PolicyStatement({
//     actions: ['sns:Publish'],
//     resources: ['*'],
// });
// backend.sendEmailFunc.resources.lambda.addToRolePolicy(snsPolicy);
backend.sendEmailFunc.resources.lambda.addToRolePolicy(sesPolicy);