---
'@linked.cm/irlcg': minor
---

Move to `@_linked/core` 3 and its one-index ontology layout. No class, term or namespace IRI changes.

- Requires `@_linked/core` ^3.0.0 (was ^2.48.0) and `@_linked/schema` ^2.0.0 (was ^1.9.2).
- The ontology is registered by `src/ontologies/index.ts` (`registerOntologies`), which the package
  entry imports; `./ontologies/*` is exported, so core's installed-ontology loader can import it.
- `src/data/irlcg.ttl` suggests the prefix `irlcg` (`vann:preferredNamespacePrefix` /
  `vann:preferredNamespaceUri`). The package registers no prefix; apps add it with `linked prefixes`.
- Terms are plain `{id}` objects with the same IRIs.

Breaking for consumers:

- `irlcg.ns`, `irlcg.dataFiles` and `irlcg.loadData` (root `irlcg` export and `./ontology`) are
  removed. Use the terms, or `createNameSpace('https://linked.cm/ont/irlcg/')` from
  `@_linked/core/utils/NameSpace`.
- The `ontologies/irlcg.register` and `ontologies/irlcg.data` modules are gone.
- `linkedOntology` is no longer exported from the package; `registerOntologies` is.
