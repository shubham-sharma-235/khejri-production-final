import type { ImageAsset } from "@/types/travel";

/**
 * PHOTO LIBRARY — every photograph used on the site, in one place.
 *
 *  • `khejri(...)`   Khejri Journeys' own photos, stored in /public/images/khejri
 *  • `commons(...)`  Photos from Wikimedia Commons (Creative Commons, no watermarks), loaded from Wikimedia
 *
 * To swap a photo, change its entry here — nothing else needs editing.
 * Before launch, prefer downloading licensed stock into /public/images and
 * using `khejri()`-style local entries (hotlinked stock depends on third-party CDNs).
 * Every third-party photo carries a credit, listed on /image-credits.
 */

type Def = Omit<ImageAsset, "width" | "height"> & { width?: number; height?: number };

function khejri(file: string, alt: string, width: number, height: number): ImageAsset {
  return { src: `/images/khejri/${file}`, alt, width, height, placeholder: false, credit: "Khejri Journeys" };
}

/**
 * Wikimedia Commons photo. thumbUrl is the 1280px thumbnail:
 *   https://upload.wikimedia.org/wikipedia/commons/thumb/{a}/{ab}/{File_name}/1280px-{File_name}
 * where {a}/{ab} are the first 1 and 2 characters of the MD5 of the file name
 * (spaces as underscores). Easiest: open the file page, click a 1280px size and copy the URL.
 */
function commons(thumbUrl: string, pageUrl: string, alt: string, author: string): Def {
  return { src: thumbUrl, alt, remote: true, placeholder: true, credit: `${author} / Wikimedia Commons`, creditUrl: pageUrl, license: "Creative Commons (see source)" };
}

const defs = {
  /* ---------------- Khejri Journeys' own photography ---------------- */
  // Size 0 × 0 = "use the photo's own shape" (the gallery sizes these from the file itself)
  ourTrip1: khejri("img-1.jpeg", "On the road with Khejri Journeys", 0, 0),
  ourTrip2: khejri("img-2.jpeg", "Travellers on a Khejri Journeys tour", 0, 0),
  pushkarFair: khejri("pushkar-fair-women.jpg", "Women in bright odhnis walking across the fairground at Pushkar in golden morning light", 1600, 975),
  cityPalaceGroup: khejri("city-palace-group.jpg", "A Khejri Journeys guide with travellers in front of the Chandra Mahal, City Palace, Jaipur", 1200, 1600),
  jantarMantarGuide: khejri("jantar-mantar-guide.jpg", "A Khejri Journeys guide with a traveller at the Jantar Mantar observatory in Jaipur", 1200, 1600),
  cityPalaceTravellers: khejri("city-palace-travellers.jpg", "Travellers with their guide at the City Palace, Jaipur", 720, 640),
  blockPrintingPoster: { ...khejri("x", "Travellers trying hand block printing at an artisan workshop", 478, 850), src: "/video/block-printing-workshop-poster.jpg" },

  /* ---------------- Wikimedia Commons (free licences, credited on /image-credits) ---------------- */
  lakePalace: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Udaipur,_India,_Taj_Lake_Palace.jpg/1280px-Udaipur,_India,_Taj_Lake_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Taj_Lake_Palace.jpg",
    "The Lake Palace floating on Lake Pichola, Udaipur",
    "Vyacheslav Argenberg",
  ),
  cityPalaceMarble: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Udaipur,_India,_Sheesh_Mahal_(Hall_of_Mirrors)_in_Udaipur_Palace.jpg/1280px-Udaipur,_India,_Sheesh_Mahal_(Hall_of_Mirrors)_in_Udaipur_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Sheesh_Mahal_(Hall_of_Mirrors)_in_Udaipur_Palace.jpg",
    "Mirror-work in the Sheesh Mahal, City Palace, Udaipur",
    "Vyacheslav Argenberg",
  ),
  textileShop: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Blocks_used_for_the_block_printing_of_clothes_,rajasthani_print_,Jaipur.jpg/1280px-Blocks_used_for_the_block_printing_of_clothes_,rajasthani_print_,Jaipur.jpg",
    "https://commons.wikimedia.org/wiki/File:Blocks_used_for_the_block_printing_of_clothes_,rajasthani_print_,Jaipur.jpg",
    "Carved wooden blocks used for hand block printing textiles in Jaipur",
    "Swapnil.Karambelkar",
  ),
  dunesGolden: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Thar_Desert,_India,_Shifting_sand_dunes.jpg/1280px-Thar_Desert,_India,_Shifting_sand_dunes.jpg",
    "https://commons.wikimedia.org/wiki/File:Thar_Desert,_India,_Shifting_sand_dunes.jpg",
    "Shifting sand dunes in the Thar desert, Rajasthan",
    "Vyacheslav Argenberg",
  ),
  hawaMahal: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Hawa_Mahal,_Jaipur,_Rajasthan,_India.jpg/1280px-Hawa_Mahal,_Jaipur,_Rajasthan,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Hawa_Mahal,_Jaipur,_Rajasthan,_India.jpg",
    "Hawa Mahal, the Palace of Winds, in Jaipur",
    "Chirag Pai",
  ),
  udaipurWindow: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Udaipur,_India,_Interiors_of_the_Udaipur_Palace.jpg/1280px-Udaipur,_India,_Interiors_of_the_Udaipur_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Interiors_of_the_Udaipur_Palace.jpg",
    "Balconies, towers and cupolas inside the City Palace, Udaipur",
    "Vyacheslav Argenberg",
  ),
  mehrangarh: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Mehrangarh_Fort_2,_Jodhpur,_Rajasthan,_India.jpg/1280px-Mehrangarh_Fort_2,_Jodhpur,_Rajasthan,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Mehrangarh_Fort_2,_Jodhpur,_Rajasthan,_India.jpg",
    "Mehrangarh Fort above Jodhpur",
    "Yann",
  ),
  mehrangarhWalls: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Jodhpur,_India,_Walls_of_Mehrangarh_Fort.jpg/1280px-Jodhpur,_India,_Walls_of_Mehrangarh_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:Jodhpur,_India,_Walls_of_Mehrangarh_Fort.jpg",
    "The walls of Mehrangarh Fort, Jodhpur",
    "Vyacheslav Argenberg",
  ),
  jaisalmer: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Jaisalmer,_India,_View_of_Jaisalmer_Fort.jpg/1280px-Jaisalmer,_India,_View_of_Jaisalmer_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:Jaisalmer,_India,_View_of_Jaisalmer_Fort.jpg",
    "Golden sandstone rooftops of Jaisalmer Fort",
    "Vyacheslav Argenberg",
  ),
  pushkarLake: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Pushkar,_India,_Pushkar_Lake,_Ghats.jpg/1280px-Pushkar,_India,_Pushkar_Lake,_Ghats.jpg",
    "https://commons.wikimedia.org/wiki/File:Pushkar,_India,_Pushkar_Lake,_Ghats.jpg",
    "Bathing ghats around Pushkar Lake",
    "Vyacheslav Argenberg",
  ),
  pushkarSacred: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Pushkar,_India,_Pushkar_Lake_and_Ghats,_Twilight.jpg/1280px-Pushkar,_India,_Pushkar_Lake_and_Ghats,_Twilight.jpg",
    "https://commons.wikimedia.org/wiki/File:Pushkar,_India,_Pushkar_Lake_and_Ghats,_Twilight.jpg",
    "The sacred lake at Pushkar at twilight",
    "Vyacheslav Argenberg",
  ),
  pushkarTown: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Pushkar,_India,_Rangji_Rangnath_Temple.jpg/1280px-Pushkar,_India,_Rangji_Rangnath_Temple.jpg",
    "https://commons.wikimedia.org/wiki/File:Pushkar,_India,_Rangji_Rangnath_Temple.jpg",
    "The Rangji temple in Pushkar",
    "Vyacheslav Argenberg",
  ),
  tajBlueSky: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal,_Agra,_India.jpg/1280px-Taj_Mahal,_Agra,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India.jpg",
    "The Taj Mahal from the south, Agra",
    "Yann",
  ),
  tajFirstLight: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Taj_Mahal_2,_Agra,_India.jpg/1280px-Taj_Mahal_2,_Agra,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Taj_Mahal_2,_Agra,_India.jpg",
    "The Taj Mahal beyond its Mughal gardens in late-afternoon light",
    "Vyacheslav Argenberg",
  ),
  agraAerial: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/A_window_view_of_Taj_Mahal_from_Agra_Fort.jpg/1280px-A_window_view_of_Taj_Mahal_from_Agra_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:A_window_view_of_Taj_Mahal_from_Agra_Fort.jpg",
    "The Taj Mahal seen through a window of Agra Fort",
    "A Ghosh 2020",
  ),
  isaKhanTomb: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Delhi,_India,_Diwan-i-Khas,_Red_Fort.jpg/1280px-Delhi,_India,_Diwan-i-Khas,_Red_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:Delhi,_India,_Diwan-i-Khas,_Red_Fort.jpg",
    "The Diwan-i-Khas, hall of private audience, in Delhi's Red Fort",
    "Vyacheslav Argenberg",
  ),
  lodhiGarden: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Tomb_of_Mohammed_Shah_(Lodhi_Garden).JPG/1280px-Tomb_of_Mohammed_Shah_(Lodhi_Garden).JPG",
    "https://commons.wikimedia.org/wiki/File:Tomb_of_Mohammed_Shah_(Lodhi_Garden).JPG",
    "The tomb of Mohammed Shah in Lodhi Garden, Delhi",
    "Lucido22",
  ),
  indiaGate: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Delhi,_India,_India_Gate.jpg/1280px-Delhi,_India,_India_Gate.jpg",
    "https://commons.wikimedia.org/wiki/File:Delhi,_India,_India_Gate.jpg",
    "India Gate, New Delhi",
    "Vyacheslav Argenberg",
  ),
  indianFood: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Rajasthani_Thali_(26444240868).jpg/1280px-Rajasthani_Thali_(26444240868).jpg",
    "https://commons.wikimedia.org/wiki/File:Rajasthani_Thali_(26444240868).jpg",
    "A Rajasthani thali",
    "Ashwin Kumar",
  ),
  indianFoodAssortment: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Rajasthani_thali_-_Mahabhog_Thali,_Pune_-_Maharashtra_-_001.jpg/1280px-Rajasthani_thali_-_Mahabhog_Thali,_Pune_-_Maharashtra_-_001.jpg",
    "https://commons.wikimedia.org/wiki/File:Rajasthani_thali_-_Mahabhog_Thali,_Pune_-_Maharashtra_-_001.jpg",
    "A thali of dal, breads, vegetables and sweets",
    "Bhuppigraphy",
  ),
  spices: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Shop_selling_spices,_at_Khari_Baoli,_Old_Delhi.jpg/1280px-Shop_selling_spices,_at_Khari_Baoli,_Old_Delhi.jpg",
    "https://commons.wikimedia.org/wiki/File:Shop_selling_spices,_at_Khari_Baoli,_Old_Delhi.jpg",
    "A spice shop in Khari Baoli, Old Delhi",
    "Michael Vito",
  ),
  tigerWalking: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Bengal_tiger_in_Ranthambore_National_Park.jpg/1280px-Bengal_tiger_in_Ranthambore_National_Park.jpg",
    "https://commons.wikimedia.org/wiki/File:Bengal_tiger_in_Ranthambore_National_Park.jpg",
    "A Bengal tiger in Ranthambore National Park",
    "Thomas Fuhrmann",
  ),
  tigerGolden: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg/1280px-080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg",
    "https://commons.wikimedia.org/wiki/File:080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg",
    "A Bengal tiger in the early-morning light at Ranthambore",
    "Giles Laurent",
  ),
  bengalTiger: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Male_T-57_(A_tiger_at_Ranthambore_National_Park,_2016).jpg/1280px-Male_T-57_(A_tiger_at_Ranthambore_National_Park,_2016).jpg",
    "https://commons.wikimedia.org/wiki/File:Male_T-57_(A_tiger_at_Ranthambore_National_Park,_2016).jpg",
    "T-57, a male tiger of Ranthambore National Park",
    "Abhishek Vats",
  ),
  gangesBoat: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Varanasi,_India,_Ganges_River.jpg/1280px-Varanasi,_India,_Ganges_River.jpg",
    "https://commons.wikimedia.org/wiki/File:Varanasi,_India,_Ganges_River.jpg",
    "The Ganges at Varanasi",
    "Vyacheslav Argenberg",
  ),
  gangesBoats: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Boats_at_sunrise_Ganges_River_Varanasi_Uttar_Pradesh_Schwiki.jpg/1280px-Boats_at_sunrise_Ganges_River_Varanasi_Uttar_Pradesh_Schwiki.jpg",
    "https://commons.wikimedia.org/wiki/File:Boats_at_sunrise_Ganges_River_Varanasi_Uttar_Pradesh_Schwiki.jpg",
    "Boats on the Ganges at sunrise, Varanasi",
    "Schwiki",
  ),
  gangesGhats: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Varanasi,_India,_Ghats_on_Ganges_River.jpg/1280px-Varanasi,_India,_Ghats_on_Ganges_River.jpg",
    "https://commons.wikimedia.org/wiki/File:Varanasi,_India,_Ghats_on_Ganges_River.jpg",
    "The ghats along the Ganges at Varanasi",
    "Vyacheslav Argenberg",
  ),
  varanasiLane: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Varanasi,_India,_Varanasi_eternal.jpg/1280px-Varanasi,_India,_Varanasi_eternal.jpg",
    "https://commons.wikimedia.org/wiki/File:Varanasi,_India,_Varanasi_eternal.jpg",
    "Old Varanasi rising above the river",
    "Vyacheslav Argenberg",
  ),
  keralaHouseboat: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kerala_backwaters,_Houseboats,_India.jpg/1280px-Kerala_backwaters,_Houseboats,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Houseboats,_India.jpg",
    "Houseboats on the Kerala backwaters",
    "Vyacheslav Argenberg",
  ),
  udaipurFromPalace: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Udaipur,_India,_Skyline_of_Udaipur_with_Udaipur_Palace.jpg/1280px-Udaipur,_India,_Skyline_of_Udaipur_with_Udaipur_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Skyline_of_Udaipur_with_Udaipur_Palace.jpg",
    "The skyline of Udaipur with the City Palace",
    "Vyacheslav Argenberg",
  ),
  cityPalaceUdaipur: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Udaipur,_India,_Architecture_of_the_Udaipur_City_Palace.jpg/1280px-Udaipur,_India,_Architecture_of_the_Udaipur_City_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Architecture_of_the_Udaipur_City_Palace.jpg",
    "Rajput and Mughal architecture at the City Palace, Udaipur",
    "Vyacheslav Argenberg",
  ),
  jodhpurBlueHouse: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Jodhpur,_India,_Panorama_of_Jodhpur_3.jpg/1280px-Jodhpur,_India,_Panorama_of_Jodhpur_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Jodhpur,_India,_Panorama_of_Jodhpur_3.jpg",
    "The blue-washed houses of Jodhpur's old city",
    "Vyacheslav Argenberg",
  ),
  jodhpurBlueLane: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Jodhpur,_India,_Gates_of_Mehrangarh_Fort.jpg/1280px-Jodhpur,_India,_Gates_of_Mehrangarh_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:Jodhpur,_India,_Gates_of_Mehrangarh_Fort.jpg",
    "One of the seven gates of Mehrangarh Fort, Jodhpur",
    "Vyacheslav Argenberg",
  ),
  zenanaMahal: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Udaipur,_India,_Intricate_architecture_of_the_Udaipur_City_Palace.jpg/1280px-Udaipur,_India,_Intricate_architecture_of_the_Udaipur_City_Palace.jpg",
    "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Intricate_architecture_of_the_Udaipur_City_Palace.jpg",
    "Carved balconies at the City Palace, Udaipur",
    "Vyacheslav Argenberg",
  ),
  camelThar: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Thar_Desert,_India,_Camels_at_the_water_well.jpg/1280px-Thar_Desert,_India,_Camels_at_the_water_well.jpg",
    "https://commons.wikimedia.org/wiki/File:Thar_Desert,_India,_Camels_at_the_water_well.jpg",
    "Camels at a water well in the Thar desert near Jaisalmer",
    "Vyacheslav Argenberg",
  ),
  camelBonfire: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Thar_Desert,_India,_Walking.jpg/1280px-Thar_Desert,_India,_Walking.jpg",
    "https://commons.wikimedia.org/wiki/File:Thar_Desert,_India,_Walking.jpg",
    "A shepherd with her flock in the Thar desert near Jaisalmer",
    "Vyacheslav Argenberg",
  ),
  rajasthanSands: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Thar_Desert,_India,_Water_well.jpg/1280px-Thar_Desert,_India,_Water_well.jpg",
    "https://commons.wikimedia.org/wiki/File:Thar_Desert,_India,_Water_well.jpg",
    "A desert well in the Thar near Jaisalmer",
    "Vyacheslav Argenberg",
  ),
  badiMahal: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/20191207_City_Palace,_Udaipur_1701_7325.jpg/1280px-20191207_City_Palace,_Udaipur_1701_7325.jpg",
    "https://commons.wikimedia.org/wiki/File:20191207_City_Palace,_Udaipur_1701_7325.jpg",
    "The City Palace beside Lake Pichola, Udaipur",
    "Jakub Hałun",
  ),
  udaipurBalcony: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Taj_Lake_Palace_in_Pichola_Lake,_Udaipur.jpg/1280px-Taj_Lake_Palace_in_Pichola_Lake,_Udaipur.jpg",
    "https://commons.wikimedia.org/wiki/File:Taj_Lake_Palace_in_Pichola_Lake,_Udaipur.jpg",
    "Lake Pichola and the Lake Palace, Udaipur",
    "Schwiki",
  ),
  cityPalaceInterior: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Jaipur,_India,_City_Palace,_Diwan-i_Khas.jpg/1280px-Jaipur,_India,_City_Palace,_Diwan-i_Khas.jpg",
    "https://commons.wikimedia.org/wiki/File:Jaipur,_India,_City_Palace,_Diwan-i_Khas.jpg",
    "The Diwan-i-Khas at the City Palace, Jaipur",
    "Vyacheslav Argenberg",
  ),
  jodhpurLake: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Jodhpur,_India,_Jodhpur_old_city_panorama_from_Mehrangarh_Fort.jpg/1280px-Jodhpur,_India,_Jodhpur_old_city_panorama_from_Mehrangarh_Fort.jpg",
    "https://commons.wikimedia.org/wiki/File:Jodhpur,_India,_Jodhpur_old_city_panorama_from_Mehrangarh_Fort.jpg",
    "Jodhpur's old city seen from Mehrangarh Fort",
    "Vyacheslav Argenberg",
  ),
  sariMarket: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Jaipur-Hawa_Mahal_Bazaar-20131016.jpg/1280px-Jaipur-Hawa_Mahal_Bazaar-20131016.jpg",
    "https://commons.wikimedia.org/wiki/File:Jaipur-Hawa_Mahal_Bazaar-20131016.jpg",
    "Clothes and textile stalls in the Hawa Mahal bazaar, Jaipur",
    "Daniel Villafruela",
  ),
  fabrics: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bapu_Bazar,_Jaipur,_20191218_1853_9472.jpg/1280px-Bapu_Bazar,_Jaipur,_20191218_1853_9472.jpg",
    "https://commons.wikimedia.org/wiki/File:Bapu_Bazar,_Jaipur,_20191218_1853_9472.jpg",
    "Evening in Bapu Bazar, Jaipur's market for textiles and shoes",
    "Jakub Hałun",
  ),
  camelsDesert: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Thar_Desert,_India,_Sand_dunes.jpg/1280px-Thar_Desert,_India,_Sand_dunes.jpg",
    "https://commons.wikimedia.org/wiki/File:Thar_Desert,_India,_Sand_dunes.jpg",
    "Sand dunes of the Thar desert near Jaisalmer",
    "Vyacheslav Argenberg",
  ),
  udaipurTraveller: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/The_TAJ_Lake_Palace,_Udaipur.jpg/1280px-The_TAJ_Lake_Palace,_Udaipur.jpg",
    "https://commons.wikimedia.org/wiki/File:The_TAJ_Lake_Palace,_Udaipur.jpg",
    "Evening over Lake Pichola and the Lake Palace, Udaipur",
    "Vishsd",
  ),
  teaPickers: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Tea_plantation_in_Munnar.jpg/1280px-Tea_plantation_in_Munnar.jpg",
    "https://commons.wikimedia.org/wiki/File:Tea_plantation_in_Munnar.jpg",
    "Tea plantations on the hills of Munnar, Kerala",
    "Jakub Michankow",
  ),

  goldenTemple: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Golden_Temple,_Amritsar_01.jpg/1280px-Golden_Temple,_Amritsar_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Golden_Temple,_Amritsar_01.jpg",
    "The Golden Temple (Harmandir Sahib) in Amritsar",
    "Bernard Gagnon",
  ),
  goldenTemple2: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Golden_Temple,_Amritsar_03.jpg/1280px-Golden_Temple,_Amritsar_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Golden_Temple,_Amritsar_03.jpg",
    "The gilded sanctum of the Golden Temple reflected in its sacred pool, Amritsar",
    "Bernard Gagnon",
  ),
  gatewayOfIndia: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Gateway_Of_India.jpg/1280px-Gateway_Of_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Gateway_Of_India.jpg",
    "The Gateway of India on Mumbai's waterfront",
    "Joe Ravi",
  ),
  paintedStork: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Painted_stork_(Mycteria_Leucocephala)_in_flight.jpg/1280px-Painted_stork_(Mycteria_Leucocephala)_in_flight.jpg",
    "https://commons.wikimedia.org/wiki/File:Painted_stork_(Mycteria_Leucocephala)_in_flight.jpg",
    "A painted stork in flight — a familiar sight at Keoladeo National Park, Bharatpur",
    "Wikimedia Commons contributor",
  ),
  jaipurRickshaws: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Jaipur,_India,_Downtown_Jaipur.jpg/1280px-Jaipur,_India,_Downtown_Jaipur.jpg",
    "https://commons.wikimedia.org/wiki/File:Jaipur,_India,_Downtown_Jaipur.jpg",
    "Rickshaws and street life in downtown Jaipur",
    "Argenberg",
  ),
  aravalliJaipur: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Aravalli_range_of_jaipur.jpg/1280px-Aravalli_range_of_jaipur.jpg",
    "https://commons.wikimedia.org/wiki/File:Aravalli_range_of_jaipur.jpg",
    "The Aravalli hills around Jaipur",
    "Wikimedia Commons contributor",
  ),
  nahargarhWalls: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Check_Posts_at_Nahargarh_Fort.JPG/1280px-Check_Posts_at_Nahargarh_Fort.JPG",
    "https://commons.wikimedia.org/wiki/File:Check_Posts_at_Nahargarh_Fort.JPG",
    "Nahargarh Fort's check posts and fortification walls winding over the Aravalli hills above Jaipur",
    "Sameer Goyal",
  ),
  amberFromJaigarh: commons(
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/An_incredible_view_of_amber_fort_from_Jaigarh.jpg/1280px-An_incredible_view_of_amber_fort_from_Jaigarh.jpg",
    "https://commons.wikimedia.org/wiki/File:An_incredible_view_of_amber_fort_from_Jaigarh.jpg",
    "Amber Fort seen from the ridge at Jaigarh in the Aravalli hills",
    "Wikimedia Commons contributor",
  ),
} satisfies Record<string, Def>;

export type PhotoKey = keyof typeof defs;

/** Look up a photo by key. Width/height default to a 3:2 frame for layout. */
export function img(key: PhotoKey): ImageAsset {
  const d = defs[key] as Def;
  return { width: 1600, height: 1067, ...d } as ImageAsset;
}

/** All third-party photos with credits — rendered on /image-credits. */
export function photoCredits() {
  return (Object.keys(defs) as PhotoKey[])
    .map((k) => img(k))
    .filter((p) => p.credit && p.credit !== "Khejri Journeys");
}

/**
 * Photos grouped by place. Journey galleries are assembled from these pools,
 * so adding a photo to a place automatically enriches every journey that visits it.
 */
export const placePhotos: Record<string, PhotoKey[]> = {
  delhi: ["isaKhanTomb", "lodhiGarden", "indiaGate"],
  agra: ["tajBlueSky", "tajFirstLight", "agraAerial"],
  jaipur: ["hawaMahal", "cityPalaceGroup", "jantarMantarGuide", "jaipurRickshaws", "amberFromJaigarh", "textileShop"],
  udaipur: ["udaipurWindow", "lakePalace", "cityPalaceUdaipur", "udaipurFromPalace", "badiMahal", "zenanaMahal"],
  jodhpur: ["mehrangarh", "jodhpurBlueHouse", "jodhpurBlueLane", "mehrangarhWalls", "jodhpurLake"],
  jaisalmer: ["jaisalmer", "camelThar", "camelBonfire", "rajasthanSands"],
  pushkar: ["pushkarLake", "pushkarFair", "pushkarSacred", "pushkarTown"],
  ranthambore: ["tigerWalking", "bengalTiger", "tigerGolden"],
  varanasi: ["gangesBoat", "gangesGhats", "varanasiLane", "gangesBoats"],
  amritsar: ["goldenTemple", "goldenTemple2"],
  mumbai: ["gatewayOfIndia"],
  bharatpur: ["paintedStork"],
  kerala: ["keralaHouseboat", "teaPickers"],
  aravalli: ["aravalliJaipur", "amberFromJaigarh", "nahargarhWalls"],
};

/** Gallery page — albums in display order. "Our journeys" holds only Khejri Journeys' own photos. */
/** A video in the gallery (file under /public) */
export type GalleryVideo = { video: string; label: string };

/** Gallery albums, in order. "Our journeys" (our own photos and video) always comes first. */
export const galleryAlbums: { slug: string; name: string; items: (PhotoKey | GalleryVideo)[] }[] = [
  {
    slug: "our-journeys",
    name: "Our journeys",
    items: [
      "ourTrip1",
      { video: "/images/khejri/vid-1.mp4", label: "A moment from a Khejri Journeys tour" },
      "ourTrip2",
      "cityPalaceGroup",
      "jantarMantarGuide",
      "pushkarFair",
      "cityPalaceTravellers",
      "blockPrintingPoster",
    ],
  },
  { slug: "golden-triangle", name: "Golden Triangle", items: ["tajFirstLight", "hawaMahal", "agraAerial", "isaKhanTomb", "tajBlueSky", "lodhiGarden", "indiaGate", "jaipurRickshaws"] },
  { slug: "rajasthan", name: "Rajasthan", items: ["udaipurWindow", "mehrangarh", "lakePalace", "jaisalmer", "jodhpurBlueHouse", "camelThar", "pushkarLake", "dunesGolden", "tigerWalking"] },
  { slug: "hills", name: "Aravalli hills", items: ["aravalliJaipur", "amberFromJaigarh", "nahargarhWalls"] },
  { slug: "food-and-crafts", name: "Food and crafts", items: ["textileShop", "spices", "fabrics", "indianFood", "sariMarket"] },
];
