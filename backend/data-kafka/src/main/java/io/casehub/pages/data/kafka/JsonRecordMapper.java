package io.casehub.pages.data.kafka;

import com.fasterxml.jackson.core.JsonFactory;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import io.casehub.pages.data.ColumnDef;

import java.io.IOException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class JsonRecordMapper {

    private static final JsonFactory JSON_FACTORY = new JsonFactory();

    private final List<ColumnDef> columns;
    private final List<String> fieldPaths;

    private JsonRecordMapper(List<ColumnDef> columns, List<String> fieldPaths) {
        this.columns = List.copyOf(columns);
        this.fieldPaths = List.copyOf(fieldPaths);
    }

    public static JsonRecordMapper discover(String json) {
        Map<String, String> fields = new LinkedHashMap<>();
        try (JsonParser p = JSON_FACTORY.createParser(json)) {
            if (p.nextToken() != JsonToken.START_OBJECT) {
                throw new IllegalArgumentException("Expected JSON object");
            }
            collectFields(p, "", fields);
        } catch (IOException e) {
            throw new IllegalArgumentException("Cannot parse JSON: " + e.getMessage(), e);
        }
        List<ColumnDef> cols = new ArrayList<>();
        List<String> paths = new ArrayList<>();
        for (var entry : fields.entrySet()) {
            cols.add(new ColumnDef(entry.getKey(), entry.getKey(), entry.getValue()));
            paths.add(entry.getKey());
        }
        return new JsonRecordMapper(cols, paths);
    }

    public List<ColumnDef> columns() {
        return columns;
    }

    public List<String> map(String json) {
        Map<String, String> values = new LinkedHashMap<>();
        try (JsonParser p = JSON_FACTORY.createParser(json)) {
            if (p.nextToken() != JsonToken.START_OBJECT) {
                throw new IllegalArgumentException("Expected JSON object");
            }
            collectValues(p, "", values);
        } catch (IOException e) {
            throw new IllegalArgumentException("Cannot parse JSON: " + e.getMessage(), e);
        }
        List<String> row = new ArrayList<>(fieldPaths.size());
        for (String path : fieldPaths) {
            row.add(values.get(path));
        }
        return row;
    }

    private static void collectFields(JsonParser p, String prefix,
                                      Map<String, String> fields) throws IOException {
        while (p.nextToken() != JsonToken.END_OBJECT) {
            String name = prefix.isEmpty() ? p.currentName() : prefix + "." + p.currentName();
            JsonToken tok = p.nextToken();
            if (tok == JsonToken.START_OBJECT) {
                collectFields(p, name, fields);
            } else if (tok == JsonToken.START_ARRAY) {
                fields.put(name, "STRING");
                p.skipChildren();
            } else {
                fields.put(name, inferType(tok));
            }
        }
    }

    private static void collectValues(JsonParser p, String prefix,
                                      Map<String, String> values) throws IOException {
        while (p.nextToken() != JsonToken.END_OBJECT) {
            String name = prefix.isEmpty() ? p.currentName() : prefix + "." + p.currentName();
            JsonToken tok = p.nextToken();
            if (tok == JsonToken.START_OBJECT) {
                collectValues(p, name, values);
            } else if (tok == JsonToken.START_ARRAY) {
                p.skipChildren();
                values.put(name, null);
            } else if (tok == JsonToken.VALUE_NULL) {
                values.put(name, null);
            } else {
                values.put(name, p.getText());
            }
        }
    }

    private static String inferType(JsonToken tok) {
        return switch (tok) {
            case VALUE_NUMBER_INT, VALUE_NUMBER_FLOAT -> "NUMBER";
            default -> "STRING";
        };
    }
}
