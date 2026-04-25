export const fetchStrings = (locale) =>
  import(`./translations/${locale}/strings.json`);
