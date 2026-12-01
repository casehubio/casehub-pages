package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;
import io.casehub.pages.data.FilterExpression;
import io.casehub.pages.data.FilterOp;
import io.casehub.pages.data.GroupOp;
import io.casehub.pages.data.DataSetOp;
import io.casehub.pages.data.QueryResult;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class KafkaDataProviderTest {

    @Test
    void type_returns_kafka() {
        KafkaDataProvider provider = new KafkaDataProvider();
        assertThat(provider.type()).isEqualTo("kafka");
    }

    @Test
    void filter_applied_in_memory() {
        WindowBuffer buf = new WindowBuffer(300, 100);
        buf.setColumns(List.of(
                new ColumnDef("name", "Name", "STRING"),
                new ColumnDef("age", "Age", "NUMBER")));
        buf.add(List.of("alice", "30"));
        buf.add(List.of("bob", "25"));

        DataSetResult snapshot = buf.snapshot();
        FilterOp filter = new FilterOp(List.of(
                new FilterExpression.StringLeaf("name",
                        Map.of("equals", "alice"))));
        DataSetResult filtered = InMemoryFilter.apply(snapshot, filter);
        assertThat(filtered.rows()).hasSize(1);
        assertThat(filtered.rows().get(0).get(0)).isEqualTo("alice");
    }

    @Test
    void filter_pushed_down_group_returned_as_remaining() {
        WindowBuffer buf = new WindowBuffer(300, 100);
        buf.setColumns(List.of(new ColumnDef("v", "V", "NUMBER")));
        buf.add(List.of("1"));
        buf.add(List.of("2"));

        DataSetResult snapshot = buf.snapshot();
        FilterOp filter = new FilterOp(List.of(
                new FilterExpression.Numeric("v", Map.of("greaterThan", 1))));
        GroupOp group = new GroupOp(null, List.of(), List.of(), null);

        DataSetResult result = snapshot;
        List<DataSetOp> remaining = new ArrayList<>();
        for (DataSetOp op : List.of(filter, group)) {
            if (op instanceof FilterOp f) {
                result = InMemoryFilter.apply(result, f);
            } else {
                remaining.add(op);
            }
        }
        QueryResult qr = new QueryResult(result, remaining);
        assertThat(qr.result().rows()).hasSize(1);
        assertThat(qr.result().rows().get(0).get(0)).isEqualTo("2");
        assertThat(qr.remainingOps()).hasSize(1);
        assertThat(qr.remainingOps().get(0)).isInstanceOf(GroupOp.class);
    }

    @Test
    void table_buffer_upsert_in_query_flow() {
        TableBuffer buf = new TableBuffer();
        buf.setColumns(List.of(
                new ColumnDef("id", "ID", "STRING"),
                new ColumnDef("status", "Status", "STRING")));
        buf.put("k1", List.of("001", "active"));
        buf.put("k1", List.of("001", "closed"));
        buf.put("k2", List.of("002", "pending"));

        DataSetResult snapshot = buf.snapshot();
        assertThat(snapshot.rows()).hasSize(2);

        FilterOp filter = new FilterOp(List.of(
                new FilterExpression.StringLeaf("status",
                        Map.of("equals", "closed"))));
        DataSetResult filtered = InMemoryFilter.apply(snapshot, filter);
        assertThat(filtered.rows()).hasSize(1);
        assertThat(filtered.rows().get(0)).containsExactly("001", "closed");
    }

    @Test
    void canHandle_returns_false_before_init() {
        KafkaDataProvider provider = new KafkaDataProvider();
        assertThat(provider.canHandle("anything")).isFalse();
    }
}
