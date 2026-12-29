import { routes, ukRouteSlugs } from '@/lib/routes';

/** The choices in the enquiry form's route list. The server accepts nothing else. */
export const enquiryRoutes: string[] = [...ukRouteSlugs.map((slug) => routes[slug].name), 'Not sure yet'];

/** The most characters each field accepts, in the form and on the server. */
export const enquiryLimits = {
  name: 100,
  email: 254,
  phone: 40,
  dates: 200,
  groupSize: 10,
  pace: 40,
  message: 5000,
} as const;
