export const extractWindSpeeds = (description = "") => {
    const regex = /(\d+)\s*mph/gi;
    const matches = [...description.matchAll(regex)].map((m) => parseInt(m[1]));
    const max = matches.length ? Math.max(...matches) : 0;
    return { matches, max };
  };
  