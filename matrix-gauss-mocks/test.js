const { assert, expect } = require('chai');
const { Matrix, createMatrixMock } = require('./matrix');

describe('Mock-методи Matrix алгоритму СЛАР', function () {
    it('фіксує виклики swapRows індексами рядків', function () {
    const m = new Matrix(2, 3, [
        [0, 2, 4],
        [1, 3, 5],
    ]);
    const matrixMock = createMatrixMock(m);

    matrixMock.swapRows(0, 1);

    assert.strictEqual(matrixMock.calls.swapRows.length, 1);
    assert.deepEqual(matrixMock.calls.swapRows[0], [0, 1]);
    expect(m.data[0]).to.deep.equal([1, 3, 5]);
    expect(m.data[1]).to.deep.equal([0, 2, 4]);
});

it('підміняє метод addScaledRow (симуляція кроку виключення)', function () {
    const m = new Matrix(2, 3, [
        [2, 4, 6],
        [4, 5, 6],
    ]);

    const matrixMock = createMatrixMock(m, {
        addScaledRow(targetRow, sourceRow, factor) {
        this.data[targetRow] = [0, -3, -6];
        return { mocked: true, targetRow, sourceRow, factor };
    },
    });

    const res = matrixMock.addScaledRow(1, 0, -2);

    assert.isTrue(res.mocked);
    assert.deepEqual(matrixMock.calls.addScaledRow[0], [1, 0, -2]);
    assert.deepEqual(m.data[1], [0, -3, -6]);
});
});