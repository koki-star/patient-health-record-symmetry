const { buildHealthRecord, isHealthRecordSymmetric } = require("../src/healthRecord");

test.each([
  ["odd same", [120, 130, 140, 130, 120], true],
  ["even same", [80, 90, 90, 80], true],
  ["not same", [100, 110, 120], false],
  ["empty list", [], true],
  ["one node", [75], true],
  ["two different", [70, 80], false],
])("checks %s", (_, values, expected) => {
  expect(isHealthRecordSymmetric(buildHealthRecord(values))).toBe(expected);
});
