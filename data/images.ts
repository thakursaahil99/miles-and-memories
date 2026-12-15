import type { SiteImage } from "./types";

/**
 * PLACEHOLDER photos from Unsplash. To use your own, put files in /public/images and
 * change the src, for example: taj: { src: "/images/taj.jpg", alt: "..." }
 * The alt text describes what is in each photo, so update it when you swap one.
 */
const unsplash = (id: string, alt: string): SiteImage => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600`,
  alt,
});

export const photos = {
  // Agra
  taj: unsplash("1564507592333-c60657eea523", "The Taj Mahal and its long reflecting pool under a clear sky"),
  tajGate: unsplash("1548013146-72479768bada", "The Taj Mahal framed by a red sandstone archway"),
  tajDawn: unsplash("1524492412937-b28074a5d7da", "The Taj Mahal and its gardens in soft morning light"),
  tajGold: unsplash("1587135941948-670b381f08ce", "The Taj Mahal against a golden sky"),
  tajFacade: unsplash("1532664189809-02133fee698d", "Close view of the marble arches of the Taj Mahal"),
  mughalHall: unsplash("1519955266818-0231b63402bc", "Visitors among the carved arches of a Mughal-era hall"),

  // Delhi
  indiaGate: unsplash("1587474260584-136574528ed5", "India Gate in New Delhi under a pink evening sky"),
  humayun: unsplash("1597040663342-45b6af3d91a5", "Humayun's Tomb and its lawns in Delhi"),
  qutub: unsplash("1598977054780-2dc700fdc9d3", "Qutub Minar lit up at dusk"),
  rajpath: unsplash("1592639296346-560c37a0f711", "Auto-rickshaws on Kartavya Path with Rashtrapati Bhavan behind"),
  curry: unsplash("1585937421612-70a008356fbe", "Bowls of North Indian curry served with rice"),
  samosa: unsplash("1601050690597-df0568f70950", "Crisp samosas with green chutney"),

  // Mathura-Vrindavan
  aarti: unsplash("1627894483216-2138af692e32", "Priests in orange robes performing evening aarti"),
  ghats: unsplash("1571536802807-30451e3955d8", "Wooden boats moored by river ghats at dusk"),

  // Rajasthan
  hawaMahal: unsplash("1477587458883-47145ed94245", "Horse carts passing the Hawa Mahal in Jaipur"),
  hawaMahalNight: unsplash("1545126178-862cdb469409", "Hawa Mahal glowing under evening lights"),
  amberFort: unsplash("1599661046289-e31897846e41", "The zigzag ramparts and gateway of Amber Fort, Jaipur"),
  albertHall: unsplash("1561486008-1011a284acfb", "Birds flying over the Albert Hall Museum in Jaipur"),
  udaipur: unsplash("1615836245337-f5b9b2303f10", "Udaipur City Palace seen across Lake Pichola"),
  dunes: unsplash("1473580044384-7ba9967e16a0", "Rippled sand dunes under a low desert sun"),
  camels: unsplash("1452022582947-b521d8779ab6", "A camel caravan crossing orange sand dunes"),
  desert: unsplash("1542401886-65d6c61db217", "Rolling desert dunes in warm light"),

  // Himachal
  shimla: unsplash("1597074866923-dc0589150358", "Colourful hillside houses of Shimla among pine forest"),
  snowRidge: unsplash("1626621341517-bbf3d9990a23", "Hikers climbing a snowy Himalayan ridge"),
  pineRiver: unsplash("1609920658906-8223bd289001", "A mountain river rushing through misty pine forest"),
  blueRange: unsplash("1605649487212-47bdab064df7", "Blue mountain peaks above a dark pine valley"),
  mountainRoad: unsplash("1581793745862-99fde7fa73d2", "A motorcyclist on an open Himalayan highway"),
  prayerFlags: unsplash("1571401835393-8c5f35328320", "Prayer flags strung in front of a snow peak"),
  snowSummit: unsplash("1454496522488-7a8e488e8606", "Snow-covered summits under a pale sky"),
  parachutes: unsplash("1601024445121-e5b82f020549", "Colourful canopies gliding across a blue sky"),

  // Uttarakhand
  kedarnath: unsplash("1612438214708-f428a707dd4e", "Pilgrims outside the stone temple of Kedarnath"),
  hillTown: unsplash("1622308644420-b20142dc993c", "A hill town below cloud-covered mountains"),
  greenHills: unsplash("1616388969587-8196f32388b4", "Sunlight over green terraced hills"),
  valley: unsplash("1506905925346-21bda4d32df4", "Mountain peaks rising above a sea of cloud at dawn"),
  rafting: unsplash("1629248457649-b082812aea6c", "A rafting team in helmets paddling through rapids"),
  raftingWave: unsplash("1530866495561-507c9faab2ed", "Rafters meeting a wave of white water"),
  tent: unsplash("1504280390367-361c6d9f38f4", "Forest seen from inside an orange tent"),
  campfire: unsplash("1478131143081-80f7f84ca84d", "Friends around a campfire in the woods"),

  // Kashmir
  dalLake: unsplash("1595815771614-ade9d652a65d", "Houseboats on Dal Lake with snowy mountains behind"),
  sonamarg: unsplash("1598091383021-15ddea10925d", "A horse grazing in a Kashmir meadow below snow peaks"),
  skiing: unsplash("1605540436563-5bca919ae766", "Skiers on a wide snowy slope"),
  snowPass: unsplash("1593181629936-11c609b8db9b", "A snow-streaked mountain valley under bright clouds"),

  // People and travel
  soloHiker: unsplash("1526772662000-3f88f10405ff", "A solo hiker with a backpack looking at the mountains"),
  soloLake: unsplash("1503220317375-aaad61436b1b", "A backpacker looking out over a still mountain lake"),
  soloMeadow: unsplash("1501555088652-021faa106b9b", "A traveller with a yellow backpack in a green valley"),
  trekkers: unsplash("1551632811-561732d1e306", "Trekkers on a mountain trail"),
  couple: unsplash("1494774157365-9e04c6720e47", "A couple in silhouette against the sunset"),
  family: unsplash("1609220136736-443140cffec6", "A smiling father carrying two children"),
  friends: unsplash("1539635278303-d4002c07eae3", "Friends laughing together on a mountain trip"),
  friendsSunset: unsplash("1506869640319-fe1a24fd76dc", "A group of friends celebrating at sunset"),
  friendsHug: unsplash("1511632765486-a01980e01a18", "Four friends arm in arm watching the sunset"),
  groupRow: unsplash("1529156069898-49953e39b3ac", "A row of friends sitting arm in arm"),

  // Services
  sedan: unsplash("1619767886558-efdc259cde1a", "A black sedan driving along a tree-lined road"),
  driving: unsplash("1449965408869-eaa3f722e40d", "A driver's hands on the steering wheel at dusk"),
  plane: unsplash("1436491865332-7a61a109cc05", "An aircraft wing above the clouds"),
  resort: unsplash("1566073771259-6a8506099945", "A resort pool lined with loungers"),
  hotelRoom: unsplash("1618773928121-c32242e63f39", "A neatly made hotel room in warm light"),
  map: unsplash("1488646953014-85cb44e25828", "A map, camera and notebook laid out for trip planning"),
} satisfies Record<string, SiteImage>;
