// Statically imported images.
// Next.js adds a content hash to the URL of imported images, so when you replace
// a file (even with the same name) browsers get the new version automatically
// instead of a cached old copy. It also provides width/height and a blur preview.
import hospitalBuilding from "@/public/images/hospital/HDCL-hospital.png";

import balKrishnaOrgyan from "@/public/images/doctors/bal-krishna-orgyan.jpeg";
import birjendraKumarSah from "@/public/images/doctors/birjendra-kumar-sah.jpeg";
import dharmanathYadav from "@/public/images/doctors/dharmanath-yadav.jpeg";
import dipendraSingh from "@/public/images/doctors/dipendra-singh.jpeg";
import kumudKumarDhital from "@/public/images/doctors/kumud-kumar-dhital.jpeg";
import rajeshShah from "@/public/images/doctors/rajesh-shah.jpeg";
import sanjayPrasadSah from "@/public/images/doctors/sanjay-prasad-sah.jpeg";

import staffHealthAssistant from "@/public/images/staff/health-assistant.jpeg";
import staffMamta from "@/public/images/staff/mamta-kumari-chaudhary.jpeg";
import staffNitesh from "@/public/images/staff/nitesh-kumar-chaudhary.jpeg";
import staffReceptionist from "@/public/images/staff/receptionist.jpeg";
import staffSugawati from "@/public/images/staff/sugawati-das-tatma.jpeg";

export { hospitalBuilding };

/** Hospital staff portraits (cropped copies in public/images/staff/web/), keyed by staff id. */
export const staffPhotos = {
  "mamta-kumari-chaudhary": staffMamta,
  "receptionist-2": staffReceptionist,
  "nitesh-kumar-chaudhary": staffNitesh,
  "health-assistant": staffHealthAssistant,
  "sugawati-das-tatma": staffSugawati,
};

/** Doctor portraits, keyed by doctor id (see `doctors` in lib/constants.ts). */
export const doctorPhotos = {
  "bal-krishna-orgyan": balKrishnaOrgyan,
  "sanjay-prasad-sah": sanjayPrasadSah,
  "dharmanath-yadav": dharmanathYadav,
  "rajesh-shah": rajeshShah,
  "kumud-kumar-dhital": kumudKumarDhital,
  "birjendra-kumar-sah": birjendraKumarSah,
  "dipendra-singh": dipendraSingh,
};
