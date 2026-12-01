package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class TableBufferTest {

    private TableBuffer buffer;

    @BeforeEach
    void setUp() {
        buffer = new TableBuffer();
        buffer.setColumns(List.of(
                new ColumnDef("id", "ID", "STRING"),
                new ColumnDef("status", "Status", "STRING")));
    }

    @Test
    void empty_table_returns_empty_result() {
        DataSetResult result = buffer.snapshot();
        assertThat(result.columns()).hasSize(2);
        assertThat(result.rows()).isEmpty();
    }

    @Test
    void put_and_snapshot_returns_row() {
        buffer.put("k1", List.of("001", "active"));
        DataSetResult result = buffer.snapshot();
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0)).containsExactly("001", "active");
    }

    @Test
    void put_same_key_upserts() {
        buffer.put("k1", List.of("001", "active"));
        buffer.put("k1", List.of("001", "closed"));
        DataSetResult result = buffer.snapshot();
        assertThat(result.rows()).hasSize(1);
        assertThat(result.rows().get(0)).containsExactly("001", "closed");
    }

    @Test
    void multiple_keys_return_all() {
        buffer.put("k1", List.of("001", "active"));
        buffer.put("k2", List.of("002", "pending"));
        DataSetResult result = buffer.snapshot();
        assertThat(result.rows()).hasSize(2);
    }
}
