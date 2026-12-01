package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class WindowBufferTest {

    private WindowBuffer buffer;

    @BeforeEach
    void setUp() {
        buffer = new WindowBuffer(5, 100);
        buffer.setColumns(List.of(
                new ColumnDef("name", "Name", "STRING"),
                new ColumnDef("value", "Value", "NUMBER")));
    }

    @Test
    void empty_buffer_returns_empty_result() {
        DataSetResult result = buffer.snapshot();
        assertThat(result.columns()).hasSize(2);
        assertThat(result.rows()).isEmpty();
    }

    @Test
    void add_and_snapshot_returns_rows() {
        buffer.add(List.of("alice", "42"));
        buffer.add(List.of("bob", "99"));
        DataSetResult result = buffer.snapshot();
        assertThat(result.rows()).hasSize(2);
        assertThat(result.rows().get(0)).containsExactly("alice", "42");
    }

    @Test
    void capacity_cap_evicts_oldest() {
        WindowBuffer small = new WindowBuffer(300, 3);
        small.setColumns(List.of(new ColumnDef("v", "V", "NUMBER")));
        small.add(List.of("1"));
        small.add(List.of("2"));
        small.add(List.of("3"));
        small.add(List.of("4"));
        DataSetResult result = small.snapshot();
        assertThat(result.rows()).hasSize(3);
        assertThat(result.rows().get(0)).containsExactly("2");
    }

    @Test
    void snapshot_is_independent_copy() {
        buffer.add(List.of("alice", "42"));
        DataSetResult first = buffer.snapshot();
        buffer.add(List.of("bob", "99"));
        DataSetResult second = buffer.snapshot();
        assertThat(first.rows()).hasSize(1);
        assertThat(second.rows()).hasSize(2);
    }
}
