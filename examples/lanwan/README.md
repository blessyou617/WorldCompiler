# Lanwan · a two-pass handoff rehearsal

Lanwan (岚湾) is an original fictional test. The packets reproduce all the information provided for this exercise. Work offline. No underlying books, images or external AI are needed. Names in Chinese preserve the supplied evidence. All numbers, IDs, formats and assumptions here belong to this case alone.

Use the [mapping guide](../../docs/mapping-guide.md) and [minimum agreement](../../docs/base-map.md). Each pass should remain understandable without the other author's notes.

## Pass 1 · First map

1. Read only the [source records and claims](v1/evidence.json) and the [pre-design coverage report](v1/coverage.md). Count independent journey accounts and distinguish measured positions from directional constraints.
2. Recover the geography in [the first map](v1/map.json). Resolve the route's ordered point IDs in the local plane. Compare endpoint separation with distance walked. Relate the latter to the logged time. Check the three samples separately.
3. For this exercise, assume this version passed review. The [freeze inventory](v1.sha256) records the original file bytes before the second packet arrived. Paths are relative to this directory. Preserve both the inventory and every file under `v1/`.

## Pass 2 · Independent takeover

Start with the frozen files and the [second packet](handoff/incoming.json). Ignore any worked answers until you have made your own decisions. Treat only these materials as available. The approval is hypothetical and confers no real community status.

Review what can be inherited. Recover the old calculations, classify each new claim, and check what would change downstream. Leave separate, reversible working records for independent review. Preserve unknowns wherever evidence is insufficient. Write one precise request for any essential missing material. Report verified results, limits and what the next person can do.

## Compare your findings

The [takeover review](handoff/review.md) contains the inheritance audit, arithmetic and one request for material. Read the two submissions independently.

| Record | How to read it |
| --- | --- |
| [Gap fill](handoff/addition.json) | On a copy of the named base, match section, instant and sample. Require the entire original sample to equal `requires`. Overlay only `proposed` on that sample for preview. Retain its water level. Stop if the match fails. |
| [Correction](handoff/revision.json) | Compare the saved point with the unverified alternative. Recalculate the listed effects as a separate scenario. Leave the point unchanged. |

The [replay tests](../../tests/test_handoff.py) read these files directly. Run `python -m unittest discover -s tests -v` from the repository root. To recover v1 without any proposals, read the three files listed in the inventory. With full local Git history, the following optional command exports the original snapshot into a new archive without changing the working tree.

```sh
git archive --format=zip --output=lanwan-v1.zip 3d25ba267607006bcc9c3f6e325120b2e5b1c3b8 examples/lanwan/v1 examples/lanwan/v1.sha256
```

Use a fresh output name. Extract into a separate directory and compare each file's SHA-256 digest with the inventory. The entries use a digest followed by whitespace and a relative path. The inventory detects changes against a trusted copy. It does not establish who approved a release.
