"""Compare fictional place relations without changing their sources or review state."""

import copy
import unittest

from wc_checks import relation_checks


def edge(identifier, predicate, start="a", end="b", **scope):
    return dict(id=identifier, from_id=start, to_id=end, predicate=predicate, **scope)


def measure(identifier, predicate, lo, hi, start="a", end="b", **scope):
    unit = "h" if predicate == "travel_time" else "m"
    return edge(identifier, predicate, start, end, bounds=dict(min=lo, max=hi, unit=unit), **scope)


class RelationChecks(unittest.TestCase):
    def test_only_supported_strict_orders_are_compared(self):
        self.assertEqual(relation_checks({}), [])
        records = [edge("n", "north_of"), edge("e", "east_of", "b", "a"),
                   edge("up", "above"), edge("in", "inside", "b", "a")]
        for predicate in ("upstream_of", "visible_from", "connected_to", "adjacent"):
            records += [edge(predicate, predicate), edge(predicate + "_back", predicate, "b", "a")]
        self.assertEqual(relation_checks({"relations": records}), [])

    def test_inverse_phrasing_and_contradictory_pairs(self):
        for direct, inverse in (("north_of", "south_of"), ("east_of", "west_of"), ("above", "below")):
            with self.subTest(direct=direct):
                records = [edge("1", direct), edge("2", inverse, "b", "a")]
                self.assertEqual(relation_checks({"relations": records}), [])
                records.append(edge("3", inverse))
                self.assertEqual(relation_checks({"relations": records}),
                                 [dict(kind="cycle", relation_ids=["1", "2", "3"])])

    def test_link_between_two_cycles_is_excluded_and_input_order_does_not_matter(self):
        records = [edge("c", "north_of", "c", "a"), edge("a", "north_of", "a", "b"),
                   edge("b", "south_of", "c", "b"), edge("bridge", "north_of", "c", "d"),
                   edge("d", "north_of", "d", "e"), edge("e", "north_of", "e", "d"),
                   edge("branch", "north_of", "c", "f")]
        world = dict(relations=records, claims=[dict(status="disputed", adopted=False)])
        original = copy.deepcopy(world)
        expected = [dict(kind="cycle", relation_ids=["a", "b", "c"]),
                    dict(kind="cycle", relation_ids=["d", "e"])]
        self.assertEqual(relation_checks(world), expected)
        self.assertEqual(world, original)
        self.assertEqual(relation_checks({"relations": records[::-1]}), expected)

    def test_long_nesting_chain_has_no_recursive_limit(self):
        records = [edge(str(i), "inside", str(i), str(i + 1)) for i in range(3000)]
        self.assertEqual(relation_checks({"relations": records}), [])
        records.append(edge("back", "inside", "3000", "2999"))
        self.assertEqual(relation_checks({"relations": records}),
                         [dict(kind="cycle", relation_ids=["2999", "back"])])

    def test_scope_is_exact_for_orders_and_intervals(self):
        for key in ("edition", "period", "scenario", "conditions"):
            with self.subTest(key=key):
                first, second = {key: "A"}, {key: "a"}
                records = [edge("1", "inside", **first), edge("2", "inside", "b", "a", **second),
                           measure("3", "travel_time", 1, 2, **first),
                           measure("4", "travel_time", 3, 4, **second)]
                self.assertEqual(relation_checks({"relations": records}), [])
                for record in records:
                    record.update(first)
                self.assertEqual(relation_checks({"relations": records}), [
                    dict(kind="cycle", relation_ids=["1", "2"]),
                    dict(kind="disjoint", relation_ids=["3", "4"])])

    def test_offline_scope_trims_edges_only_and_preserves_original_records(self):
        padded = dict(edition="  A ", period="\tSpring", scenario="  ", conditions="Low tide\n")
        trimmed = dict(edition="A", period="Spring", conditions="Low tide")
        records = [edge("1", "north_of", **padded), edge("2", "south_of", **trimmed),
                   measure("3", "distance", 0, 2, **padded), measure("4", "distance", 3, 4, **trimmed),
                   edge("5", "south_of", **dict(trimmed, conditions="Low  tide"))]
        original = copy.deepcopy(records)
        self.assertEqual(relation_checks({"relations": records}), [
            dict(kind="cycle", relation_ids=["1", "2"]),
            dict(kind="disjoint", relation_ids=["3", "4"])])
        self.assertEqual(records, original)

    def test_intersection_is_inclusive_and_compares_the_entire_group(self):
        records = [measure("d1", "distance", 0, 3), measure("d2", "distance", 3, 9, "b", "a"),
                   measure("d3", "distance", 3, 3), measure("other", "distance", 8, 9, "a", "c")]
        self.assertEqual(relation_checks({"relations": records}), [])
        records.append(measure("d4", "distance", 0, 0, "b", "a"))
        self.assertEqual(relation_checks({"relations": records}),
                         [dict(kind="disjoint", relation_ids=["d1", "d2", "d3", "d4"])])

    def test_separate_directional_routes_quantities_and_units(self):
        records = [measure("d", "distance", 1, 2), measure("r", "route_length", 10, 15),
                   measure("r2", "route_length", 20, 25, "b", "a"),
                   measure("t", "travel_time", 4, 5), measure("t2", "travel_time", 6, 7, "b", "a")]
        # A future reader may encounter units outside the current writer's vocabulary.
        other_unit = measure("legacy", "distance", 30, 40)
        other_unit["bounds"]["unit"] = "km"
        records.append(other_unit)
        self.assertEqual(relation_checks({"relations": records}), [])
        records.append(measure("r3", "route_length", 16, 17))
        self.assertEqual(relation_checks({"relations": records}),
                         [dict(kind="disjoint", relation_ids=["r", "r3"])])
