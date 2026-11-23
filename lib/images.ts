// Statically imported images.
// Next.js adds a content hash to the URL of imported images, so when you replace
// a file (even with the same name) browsers get the new version automatically
// instead of a cached old copy. It also provides width/height and a blur preview.
import hospitalBuilding from "@/public/images/hospital/HDCL-hospital.png";

import balKrishnaOrgyan from "@/public/images/doctors/bal-krishna-orgyan.webp";
import birjendraKumarSah from "@/public/images/doctors/birjendra-kumar-sah.webp";
import dharmanathYadav from "@/public/images/doctors/dharmanath-yadav.webp";
import dipendraSingh from "@/public/images/doctors/dipendra-singh.webp";
import kumudKumarDhital from "@/public/images/doctors/kumud-kumar-dhital.webp";
import rajeshShah from "@/public/images/doctors/rajesh-shah.webp";
import sanjayPrasadSah from "@/public/images/doctors/sanjay-prasad-sah.webp";

import staffHealthAssistant from "@/public/images/staff/web/health-assistant.webp";
import staffMamta from "@/public/images/staff/web/mamta-kumari-chaudhary.webp";
import staffNitesh from "@/public/images/staff/web/nitesh-kumar-chaudhary.webp";
import staffReceptionist from "@/public/images/staff/web/receptionist.webp";
import staffSugawati from "@/public/images/staff/web/sugawati-das-tatma.webp";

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
