/**
 * The package's own facts about the IRLCG ontology that are not terms in its data — kept beside the
 * generated modules (`irlcg.ts`, the terms, and `index.ts`, which registers the ontology), which
 * `linked generate-ontology` rewrites from `src/data/irlcg.ttl` and package.json
 * `"linkedOntologies"` and which must not be edited by hand.
 */
import { createNameSpace } from '@_linked/core/utils/NameSpace';
import * as terms from './irlcg.js';

export const ontologyBaseUri = 'https://linked.cm/ont/irlcg/' as const;
export const legacyOntologyBaseUri = 'http://lincd.org/ont/irlcg/' as const;

/** The pre-2026 namespace. Its classes are deprecated subclasses of the current ones (see the data). */
export const legacy = createNameSpace(legacyOntologyBaseUri);
/** The ontology itself (its namespace IRI). */
export const _self = createNameSpace(ontologyBaseUri)('');

// Portable classes. Person and Organization deliberately remain Schema.org
// classes and Topic remains skos:Concept; aliases are not minted here.
export const portableClasses = {
  Team: terms.Team,
  Action: terms.Action,
  ActionPlan: terms.ActionPlan,
  Event: terms.Event,
  Mission: terms.Mission,
  Opportunity: terms.Opportunity,
  RSVP: terms.RSVP,
  CheckIn: terms.CheckIn,
  CheckOut: terms.CheckOut,
  Invite: terms.Invite,
  Alliance: terms.Alliance,
  Mentorship: terms.Mentorship,
} as const;
