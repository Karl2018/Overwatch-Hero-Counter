// Picking logic, kept free of page code so it can be tested on its own.

/** Lower case, no accents or punctuation: "Lúcio" becomes "lucio", "D.Va" becomes "dva". */
export function slug(text) {
  return text.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matches(hero, search) {
  return [hero.name, ...(hero.aliases ?? [])].some((name) => slug(name).includes(slug(search)));
}

/**
 * Ranks heroes to play against the chosen enemies.
 * One point for each enemy a hero counters, minus one for each enemy that counters them.
 * Where sources disagree and two heroes are listed as countering each other, it counts as even.
 * Heroes that counter nobody on the enemy team are left out.
 */
export function rankPicks(heroes, enemyNames, role = 'All') {
  const enemies = heroes.filter((hero) => enemyNames.includes(hero.name));
  return heroes
    .filter((hero) => role === 'All' || hero.role === role)
    .map((hero) => {
      const beats = (enemy) => enemy.counteredBy.includes(hero.name);
      const losesTo = (enemy) => hero.counteredBy.includes(enemy.name);
      const strongAgainst = enemies.filter((enemy) => beats(enemy) && !losesTo(enemy)).map((enemy) => enemy.name);
      const weakAgainst = enemies.filter((enemy) => losesTo(enemy) && !beats(enemy)).map((enemy) => enemy.name);
      return { hero, strongAgainst, weakAgainst, score: strongAgainst.length - weakAgainst.length };
    })
    .filter((pick) => pick.strongAgainst.length > 0)
    .sort((a, b) => b.score - a.score
      || b.strongAgainst.length - a.strongAgainst.length
      || a.hero.name.localeCompare(b.hero.name));
}
