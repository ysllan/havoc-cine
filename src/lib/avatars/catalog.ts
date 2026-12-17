export type AvatarItem = { id: string; name: string };
export type AvatarGroup = { group: string; items: AvatarItem[]; transparent?: boolean };

export const avatarUrl = (id: string): string => `/avatars/${id}.webp`;

export const AVATAR_CATALOG: AvatarGroup[] = [
  {
    group: "People",
    transparent: true,
    items: [
      { id: "havoc_person_01", name: "Person 1" },
      { id: "havoc_person_02", name: "Person 2" },
      { id: "havoc_person_03", name: "Person 3" },
      { id: "havoc_person_04", name: "Person 4" },
      { id: "havoc_person_05", name: "Person 5" },
      { id: "havoc_person_06", name: "Person 6" },
      { id: "havoc_person_07", name: "Person 7" },
      { id: "havoc_person_08", name: "Person 8" },
      { id: "havoc_person_09", name: "Person 9" },
      { id: "havoc_person_10", name: "Person 10" },
      { id: "havoc_person_11", name: "Person 11" },
      { id: "havoc_person_12", name: "Person 12" },
      { id: "havoc_person_13", name: "Person 13" },
      { id: "havoc_person_14", name: "Person 14" },
      { id: "havoc_person_15", name: "Person 15" },
      { id: "havoc_person_16", name: "Person 16" },
      { id: "havoc_person_17", name: "Person 17" },
    ],
  },
  {
    group: "Face",
    items: [
      { id: "havoc_face_01", name: "Red" },
      { id: "havoc_face_02", name: "Orange" },
      { id: "havoc_face_03", name: "Gold" },
      { id: "havoc_face_04", name: "Green" },
      { id: "havoc_face_05", name: "Teal" },
      { id: "havoc_face_06", name: "Blue" },
      { id: "havoc_face_07", name: "Indigo" },
      { id: "havoc_face_08", name: "Purple" },
      { id: "havoc_face_09", name: "Pink" },
      { id: "havoc_face_10", name: "Rose" },
      { id: "havoc_face_11", name: "Slate" },
      { id: "havoc_face_12", name: "Graphite" },
    ],
  },
  {
    group: "Misc",
    items: [
      { id: "havoc_misc_01", name: "Dreamer" },
      { id: "havoc_misc_02", name: "Rebel" },
      { id: "havoc_misc_03", name: "Techie" },
      { id: "havoc_misc_04", name: "Zen Master" },
      { id: "havoc_misc_05", name: "Ninja" },
      { id: "havoc_misc_06", name: "Robot" },
      { id: "havoc_misc_08", name: "Wizard" },
    ],
  },
  {
    group: "Animals",
    items: [
      { id: "havoc_animal_01", name: "Brave Lion" },
      { id: "havoc_animal_02", name: "Cheerful Koala" },
      { id: "havoc_animal_04", name: "Curious Raccoon" },
      { id: "havoc_animal_05", name: "Friendly Bear" },
      { id: "havoc_animal_06", name: "Happy Panda" },
      { id: "havoc_animal_07", name: "Magic Unicorn" },
      { id: "havoc_animal_08", name: "Mysterious Owl" },
    ],
  },
  {
    group: "Space",
    items: [
      { id: "havoc_space_01", name: "Nova" },
      { id: "havoc_space_02", name: "Satellite" },
      { id: "havoc_space_03", name: "Visitor" },
    ],
  },
  {
    group: "Elements",
    items: [
      { id: "havoc_element_01", name: "Earth" },
      { id: "havoc_element_02", name: "Fire" },
      { id: "havoc_element_03", name: "Electric" },
      { id: "havoc_element_04", name: "Water" },
    ],
  },
  {
    group: "Manga",
    items: [
      { id: "eboy_manga_eyes_bw_zoomed", name: "Manga Boy" },
      { id: "egirl_manga_eyes_bw_zoomed_distinct", name: "Manga Girl" },
    ],
  },
  {
    group: "Kawaii",
    items: [
      { id: "havoc_kawaii_01", name: "Grumpy" },
      { id: "havoc_kawaii_02", name: "Shocked" },
      { id: "havoc_kawaii_03", name: "Thinking" },
      { id: "havoc_kawaii_04", name: "Kiss" },
      { id: "havoc_kawaii_05", name: "Crying" },
      { id: "havoc_kawaii_06", name: "Sly" },
      { id: "havoc_kawaii_07", name: "Grin" },
      { id: "havoc_kawaii_08", name: "Smile" },
      { id: "havoc_kawaii_10", name: "Wink" },
    ],
  },
  {
    group: "Cats",
    items: [
      { id: "havoc_cat_01", name: "Flash Tabby" },
      { id: "havoc_cat_02", name: "Midnight Blep" },
      { id: "havoc_cat_03", name: "Cloud Grump" },
      { id: "havoc_cat_04", name: "Tiny Headset" },
    ],
  },
];

export const AVATAR_COUNT = AVATAR_CATALOG.reduce((n, g) => n + g.items.length, 0);

const KEPT_URLS = new Set(AVATAR_CATALOG.flatMap((g) => g.items.map((i) => avatarUrl(i.id))));

export function isRemovedBuiltinAvatar(value: string | null | undefined): boolean {
  return typeof value === "string" && value.startsWith("/avatars/") && !KEPT_URLS.has(value);
}
