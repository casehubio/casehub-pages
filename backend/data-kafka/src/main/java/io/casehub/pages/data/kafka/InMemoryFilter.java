package io.casehub.pages.data.kafka;

import io.casehub.pages.data.ColumnDef;
import io.casehub.pages.data.DataSetResult;
import io.casehub.pages.data.FilterExpression;
import io.casehub.pages.data.FilterOp;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public final class InMemoryFilter {

    public static DataSetResult apply(DataSetResult input, FilterOp op) {
        if (op.expressions().isEmpty()) return input;
        List<ColumnDef> cols = input.columns();
        List<List<String>> filtered = new ArrayList<>();
        for (List<String> row : input.rows()) {
            if (matchesAll(row, cols, op.expressions())) {
                filtered.add(row);
            }
        }
        return new DataSetResult(cols, filtered);
    }

    private static boolean matchesAll(List<String> row, List<ColumnDef> cols,
                                      List<FilterExpression> exprs) {
        for (FilterExpression expr : exprs) {
            if (!matches(row, cols, expr)) return false;
        }
        return true;
    }

    private static boolean matches(List<String> row, List<ColumnDef> cols,
                                   FilterExpression expr) {
        return switch (expr) {
            case FilterExpression.And and ->
                    and.children().stream().allMatch(c -> matches(row, cols, c));
            case FilterExpression.Or or ->
                    or.children().stream().anyMatch(c -> matches(row, cols, c));
            case FilterExpression.Not not ->
                    !matches(row, cols, not.child());
            case FilterExpression.StringLeaf leaf ->
                    matchString(row, cols, leaf);
            case FilterExpression.Numeric num ->
                    matchNumeric(row, cols, num);
            case FilterExpression.DateLeaf date -> true;
            case FilterExpression.Unresolved u -> true;
        };
    }

    private static int columnIndex(List<ColumnDef> cols, String id) {
        for (int i = 0; i < cols.size(); i++) {
            if (cols.get(i).id().equals(id)) return i;
        }
        return -1;
    }

    private static boolean matchString(List<String> row, List<ColumnDef> cols,
                                       FilterExpression.StringLeaf leaf) {
        int idx = columnIndex(cols, leaf.columnId());
        if (idx < 0 || idx >= row.size()) return true;
        String val = row.get(idx);
        if (val == null) return false;
        Map<String, Object> filter = leaf.filter();
        if (filter.containsKey("equals")) {
            return val.equals(String.valueOf(filter.get("equals")));
        }
        if (filter.containsKey("contains")) {
            return val.contains(String.valueOf(filter.get("contains")));
        }
        return true;
    }

    private static boolean matchNumeric(List<String> row, List<ColumnDef> cols,
                                        FilterExpression.Numeric num) {
        int idx = columnIndex(cols, num.columnId());
        if (idx < 0 || idx >= row.size()) return true;
        String val = row.get(idx);
        if (val == null) return false;
        double dval;
        try {
            dval = Double.parseDouble(val);
        } catch (NumberFormatException e) {
            return false;
        }
        Map<String, Object> filter = num.filter();
        if (filter.containsKey("greaterThan")) {
            return dval > toDouble(filter.get("greaterThan"));
        }
        if (filter.containsKey("lessThan")) {
            return dval < toDouble(filter.get("lessThan"));
        }
        if (filter.containsKey("equals")) {
            return dval == toDouble(filter.get("equals"));
        }
        return true;
    }

    private static double toDouble(Object v) {
        return v instanceof Number n ? n.doubleValue() : Double.parseDouble(v.toString());
    }

    private InMemoryFilter() {}
}
