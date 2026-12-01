package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class JsonRecordMapperTest {

    @Test
    void discover_extracts_columns_from_first_record() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"name\":\"alice\",\"age\":30}");
        List<ColumnDef> cols = mapper.columns();
        assertThat(cols).hasSize(2);
        assertThat(cols.get(0).id()).isEqualTo("name");
        assertThat(cols.get(1).id()).isEqualTo("age");
    }

    @Test
    void map_returns_values_in_column_order() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"name\":\"alice\",\"age\":30}");
        List<String> row = mapper.map("{\"name\":\"bob\",\"age\":25}");
        assertThat(row).containsExactly("bob", "25");
    }

    @Test
    void map_missing_field_returns_null() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"name\":\"alice\",\"age\":30}");
        List<String> row = mapper.map("{\"name\":\"bob\"}");
        assertThat(row).containsExactly("bob", null);
    }

    @Test
    void nested_object_flattened_with_dot() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"user\":{\"name\":\"alice\"},\"score\":10}");
        assertThat(mapper.columns().stream().map(ColumnDef::id).toList())
                .containsExactly("user.name", "score");
        List<String> row = mapper.map(
                "{\"user\":{\"name\":\"bob\"},\"score\":20}");
        assertThat(row).containsExactly("bob", "20");
    }

    @Test
    void number_type_inferred() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"count\":42,\"label\":\"x\"}");
        assertThat(mapper.columns().get(0).type()).isEqualTo("NUMBER");
        assertThat(mapper.columns().get(1).type()).isEqualTo("STRING");
    }

    @Test
    void boolean_values_mapped_as_string() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"active\":true,\"name\":\"x\"}");
        List<String> row = mapper.map("{\"active\":false,\"name\":\"y\"}");
        assertThat(row).containsExactly("false", "y");
    }

    @Test
    void null_value_mapped_as_null() {
        JsonRecordMapper mapper = JsonRecordMapper.discover(
                "{\"a\":\"x\",\"b\":null}");
        List<String> row = mapper.map("{\"a\":\"y\",\"b\":null}");
        assertThat(row).containsExactly("y", null);
    }
}
