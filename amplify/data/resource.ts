import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { sendEmailFunc } from "../functions/send-email/resource";

const schema = a.schema({
    // The main database for all retreat registrations

    RSVP: a.model({
        name: a.string().required(),
        email: a.string().required(),
        phoneNumber: a.string().required(),
        district: a.string().required(),    // Alachua, South, East, or Suwannee
        churchName: a.string().required(),
        retreatName: a.string(),            // e.g., "2026 Spring Lay Retreat"
        attending: a.boolean().required(),
        totalGuests: a.integer().default(1),
        additionalGuestNames: a.string(),    // A simple list of names
        notes: a.string(),                  // Special requests or dietary needs
    }).authorization(allow => [
        allow.group("ADMINS"),               // Admins can see the whole list
        allow.publicApiKey().to(['create'])  // Anyone can sign up
    ]),

    // Keep the mutation for confirmation emails
    sendEmail: a
        .mutation()
        .arguments({
            to: a.string().required(),
            name: a.string().required(),
            attendanceMessage: a.string(),
        })
        .returns(a.string())
        .handler(a.handler.function(sendEmailFunc))
        .authorization((allow) => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;
export const data = defineData({
    schema,
    authorizationModes: {
        defaultAuthorizationMode: 'apiKey',
        apiKeyAuthorizationMode: {
            expiresInDays: 365, // Increased to 1 year for the retreat cycle
        },
    },
});