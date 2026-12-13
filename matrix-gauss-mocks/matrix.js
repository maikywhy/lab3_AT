class Matrix {
    constructor(rows, cols, data = null) {
        this.rows = rows;
        this.cols = cols;
        this.data = data
        ? data.map((row) => row.slice())
        : Array.from({ length: rows }, () => Array(cols).fill(0));
    }

    swapRows(rowA, rowB) {
        const temp = this.data[rowA];
        this.data[rowA] = this.data[rowB];
        this.data[rowB] = temp;
        return this;
    }

    addScaledRow(targetRow, sourceRow, factor) {
        for (let c = 0; c < this.cols; c++) {
        this.data[targetRow][c] += factor * this.data[sourceRow][c];
    }
    return this;
    }
}

function createMatrixMock(matrixInstance, overrides = {}) {
    const calls = {
        swapRows: [],
        addScaledRow: [],
    };

    const mock = {
        rows: matrixInstance.rows,
        cols: matrixInstance.cols,
        data: matrixInstance.data,
        calls,
        swapRows(rowA, rowB) {
        calls.swapRows.push([rowA, rowB]);
        if (typeof overrides.swapRows === 'function') {
            return overrides.swapRows.call(matrixInstance, rowA, rowB);
        }
        return matrixInstance.swapRows(rowA, rowB);
    },
    addScaledRow(targetRow, sourceRow, factor) {
        calls.addScaledRow.push([targetRow, sourceRow, factor]);
        if (typeof overrides.addScaledRow === 'function') {
            return overrides.addScaledRow.call(matrixInstance, targetRow, sourceRow, factor);
        }
        return matrixInstance.addScaledRow(targetRow, sourceRow, factor);
    },
    };

    return mock;
}

module.exports = { Matrix, createMatrixMock };