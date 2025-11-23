export function filterData(data, filters) {
  let output = [...data];

  Object.entries(filters).forEach(([key, value]) => {
    if (!value) return;
    output = output.filter(item => String(item[key]).includes(String(value)));
  });

  return output;
}
