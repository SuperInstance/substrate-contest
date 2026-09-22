// substrate-contest: CONTEST opcode
// CONTEST(obs) -> counter_obs
// Creates a counter-observation that disputes the original. Both are preserved
// (the substrate HOLDS the contradiction).

const { fnv1a64Hex } = require('@superinstance/observation-primitive');

function contest(originalObs, contestor, counterEvidence) {
  if (!originalObs?.id) throw new Error('contest requires original observation with id');
  if (!contestor?.id && typeof contestor !== 'string') {
    throw new Error('contest requires contestor with id');
  }
  const contestorId = typeof contestor === 'string' ? contestor : contestor.id;
  const time = Date.now();

  const counterObs = {
    type: 'counter_observation',
    id: fnv1a64Hex(JSON.stringify({
      o: originalObs.id,
      c: contestorId,
      e: counterEvidence || null,
      t: time,
    })),
    counters: originalObs.id,
    counter_to: {
      subject: originalObs.subject,
      predicate: originalObs.predicate,
      object: originalObs.object,
    },
    contestor: contestorId,
    evidence: counterEvidence || null,
    time,
    is_disputable: true, // CONTEST can be further contested
  };

  return counterObs;
}

module.exports = { contest };
