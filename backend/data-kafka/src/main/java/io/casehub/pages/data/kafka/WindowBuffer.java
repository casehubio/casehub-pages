package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.concurrent.locks.ReadWriteLock;
import java.util.concurrent.locks.ReentrantReadWriteLock;

public class WindowBuffer {

    private final int windowSeconds;
    private final int maxRecords;
    private final Deque<TimestampedRow> rows = new ArrayDeque<>();
    private final ReadWriteLock lock = new ReentrantReadWriteLock();
    private volatile List<ColumnDef> columns = List.of();

    public WindowBuffer(int windowSeconds, int maxRecords) {
        this.windowSeconds = windowSeconds;
        this.maxRecords = maxRecords;
    }

    public void setColumns(List<ColumnDef> columns) {
        this.columns = List.copyOf(columns);
    }

    public void add(List<String> row) {
        long now = System.currentTimeMillis();
        lock.writeLock().lock();
        try {
            evict(now);
            rows.addLast(new TimestampedRow(now, row));
            while (rows.size() > maxRecords) {
                rows.removeFirst();
            }
        } finally {
            lock.writeLock().unlock();
        }
    }

    public DataSetResult snapshot() {
        lock.readLock().lock();
        try {
            List<List<String>> copy = new ArrayList<>(rows.size());
            for (TimestampedRow tr : rows) {
                copy.add(List.copyOf(tr.row));
            }
            return new DataSetResult(List.copyOf(columns), copy);
        } finally {
            lock.readLock().unlock();
        }
    }

    private void evict(long now) {
        long cutoff = now - (windowSeconds * 1000L);
        while (!rows.isEmpty() && rows.peekFirst().timestamp < cutoff) {
            rows.removeFirst();
        }
    }

    private record TimestampedRow(long timestamp, List<String> row) {}
}
