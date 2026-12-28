"""Read-only consistency checks on place relations in a single project."""

from collections import defaultdict


_ORDERS = {"north_of", "east_of", "above", "inside"}
_INVERSE = {"south_of": "north_of", "west_of": "east_of", "below": "above"}
_QUANTITIES = {"distance", "route_length", "travel_time"}


def _cycle_groups(edges):
    """Group all edges lying on cycles, excluding one-way links between cycles."""
    forward = defaultdict(list)
    reverse = defaultdict(list)
    for start, end, _ in edges:
        forward[start].append(end)
        reverse[end].append(start)

    # Iterative Kosaraju traversal keeps long chains off the Python call stack.
    seen = set()
    finished = []
    for root in forward:
        if root in seen:
            continue
        seen.add(root)
        stack = [(root, iter(forward[root]))]
        while stack:
            node, neighbors = stack[-1]
            for child in neighbors:
                if child not in seen:
                    seen.add(child)
                    stack.append((child, iter(forward.get(child, ()))))
                    break
            else:
                finished.append(node)
                stack.pop()

    component = {}
    for root in reversed(finished):
        if root in component:
            continue
        component[root] = root
        pending = [root]
        while pending:
            for parent in reverse[pending.pop()]:
                if parent not in component:
                    component[parent] = root
                    pending.append(parent)

    groups = defaultdict(list)
    for start, end, relation_id in edges:
        if component[start] == component[end]:
            groups[component[start]].append(relation_id)
    return groups.values()


def relation_checks(world):
    """Return review groups for validated records, without judging their evidence."""
    orders = defaultdict(list)
    ranges = defaultdict(list)
    for relation in world.get("relations", ()):
        # Apply the writer's whitespace rule to offline records without editing them.
        scope = tuple(str.strip(relation.get(key, ""))
                      for key in ("edition", "period", "scenario", "conditions"))
        start, end = relation["from_id"], relation["to_id"]
        predicate = relation["predicate"]
        if predicate in _INVERSE:
            predicate = _INVERSE[predicate]
            start, end = end, start
        if predicate in _ORDERS:
            orders[scope, predicate].append((start, end, relation["id"]))
        elif predicate in _QUANTITIES:
            # Only straight-line distance is symmetric. Routes and times can differ by direction.
            if predicate == "distance" and start > end:
                start, end = end, start
            bounds = relation["bounds"]
            key = scope, predicate, start, end, bounds["unit"]
            ranges[key].append((bounds["min"], bounds["max"], relation["id"]))

    checks = []
    for edges in orders.values():
        if len(edges) > 1:
            for ids in _cycle_groups(edges):
                checks.append(dict(kind="cycle", relation_ids=sorted(ids)))
    for intervals in ranges.values():
        # A group has no common value even if some individual pairs overlap.
        if max(lo for lo, _, _ in intervals) > min(hi for _, hi, _ in intervals):
            checks.append(dict(kind="disjoint", relation_ids=sorted(i for _, _, i in intervals)))
    return sorted(checks, key=lambda check: (check["kind"], check["relation_ids"]))
