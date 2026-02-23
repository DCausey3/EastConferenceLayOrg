import { defineFunction } from '@aws-amplify/backend';


export const sendEmailFunc = defineFunction({
    name: 'send-email-handler',
    entry: './handler.ts',
});