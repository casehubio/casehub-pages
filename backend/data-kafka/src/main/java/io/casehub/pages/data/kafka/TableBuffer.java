package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;

public class TableBuffer {

    private final ConcurrentHashMap<String, List<String>> rows = new ConcurrentHashMap<>();
    private volatile List<ColumnDef> columns = List.of();

    public void setColumns(List<ColumnDef> columns) {
        this.columns = List.copyOf(columns);
    }

    public void put(String key, List<String> row) {
        rows.put(key, List.copyOf(row));
    }

    public DataSetResult snapshot() {
        List<List<String>> copy = new ArrayList<>(rows.values());
        return new DataSetResult(List.copyOf(columns), copy);
    }
}
