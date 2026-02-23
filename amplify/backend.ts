import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { sendEmailFunc } from './functions/send-email/resource';
import * as iam from 'aws-cdk-lib/aws-iam';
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
// Grant SES send permissions to your Lambda
const sesPolicy = new iam.PolicyStatement({
    actions: ['ses:SendEmail', 'ses:SendRawEmail'],
    resources: ['*'], // Or restrict to your specific SES identity ARN
});

const snsPolicy = new iam.PolicyStatement({
    actions: ['sns:Publish'],
    resources: ['*'],
});
backend.sendEmailFunc.resources.lambda.addToRolePolicy(snsPolicy);
backend.sendEmailFunc.resources.lambda.addToRolePolicy(sesPolicy);