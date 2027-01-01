// จต.2 = ordinary recruitment permit. จต.2ข = Japan technical-trainee permit (type: "trainee" in data/rounds.js).
// The two differ on fees: จต.2 bans them, จต.2ข clause 3.2 allows them up to the set rate. Never mix the wording.

export const isTrainee = (r) => r.type === "trainee";

export const permitCode = (r) => (isTrainee(r) ? "จต.2ข" : "จต.2");

export const TRAINEE_LABEL = "ฝึกงานญี่ปุ่น";
