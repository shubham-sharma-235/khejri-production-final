/**
 * ARAVALLI TREK TEAM
 *
 * Names confirmed by the client. To finish this section:
 *  1. Confirm each person's role (trek leader / walking guide / support crew).
 *  2. Add a portrait: save a square photo (min. 800×800) to
 *     /public/images/team/<file>.jpg and set `photo: "/images/team/<file>.jpg"`.
 * Until a photo is added, initials are shown in a neutral tile.
 */
export type TeamMember = {
  name: string;
  /** Leave empty until confirmed — it is hidden on the live site */
  role: string;
  photo?: string;
};

export const trekTeam: TeamMember[] = [
  { name: "Vijendra Singh Naruka", role: "Operations Manager" },
  { name: "Lokendra Singh Boya", role: "" },
  { name: "Ravindra Singh", role: "" },
  { name: "Om Singh", role: "" },
];

/** The different roles on a trek — explained on trek pages and Our Story */
export const trekRoles = [
  {
    title: "Operations manager",
    text: "Plans every trek behind the scenes — choosing the trail for your group, timing, transport, permissions and back-up plans — and stays in touch with the team throughout.",
  },
  {
    title: "Trek leader",
    text: "Leads the group on the trail. Gives the safety briefing, sets a pace that works for everyone and makes the calls on route, rest stops and weather.",
  },
  {
    title: "Walking guides",
    text: "Walk alongside you, at the front and the back of the group — pointing out birds, plants, villages and the stories of the forts on the ridges, and making sure no one is left behind.",
  },
  {
    title: "Support crew",
    text: "Look after the practical side: water and refreshments, breakfast on the hill, and vehicle support at the start and finish.",
  },
];
