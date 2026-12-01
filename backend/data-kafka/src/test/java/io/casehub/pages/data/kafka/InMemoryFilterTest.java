package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;
import io.casehub.pages.data.FilterExpression;
import io.casehub.pages.data.FilterOp;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class InMemoryFilterTest {

    private static final List<ColumnDef> COLS = List.of(
            new ColumnDef("name", "Name", "STRING"),
            new ColumnDef("age", "Age", "NUMBER"));

    private static DataSetResult data(List<List<String>> rows) {
        return new DataSetResult(COLS, rows);
    }

    @Test
    void string_equals_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("bob", "25")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.StringLeaf("name",
                        Map.of("equals", "alice"))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0).get(0)).isEqualTo("alice");
    }

    @Test
    void string_contains_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("bob", "25")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.StringLeaf("name",
                        Map.of("contains", "li"))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0).get(0)).isEqualTo("alice");
    }

    @Test
    void numeric_greater_than_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("bob", "25")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.Numeric("age",
                        Map.of("greaterThan", 27))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0).get(0)).isEqualTo("alice");
    }

    @Test
    void and_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("alice", "20"),
                List.of("bob", "30")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.And(List.of(
                        new FilterExpression.StringLeaf("name",
                                Map.of("equals", "alice")),
                        new FilterExpression.Numeric("age",
                                Map.of("greaterThan", 25))))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0)).containsExactly("alice", "30");
    }

    @Test
    void or_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("bob", "25"),
                List.of("carol", "35")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.Or(List.of(
                        new FilterExpression.StringLeaf("name",
                                Map.of("equals", "alice")),
                        new FilterExpression.StringLeaf("name",
                                Map.of("equals", "carol"))))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(2);
    }

    @Test
    void not_filter() {
        DataSetResult input = data(List.of(
                List.of("alice", "30"),
                List.of("bob", "25")));
        FilterOp op = new FilterOp(List.of(
                new FilterExpression.Not(
                        new FilterExpression.StringLeaf("name",
                                Map.of("equals", "alice")))));
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0).get(0)).isEqualTo("bob");
    }

    @Test
    void empty_filter_returns_all() {
        DataSetResult input = data(List.of(
                List.of("alice", "30")));
        FilterOp op = new FilterOp(List.of());
        DataSetResult result = InMemoryFilter.apply(input, op);
        assertThat(result.rows()).hasSize(1);
    }
}
