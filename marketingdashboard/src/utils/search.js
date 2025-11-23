export function searchData(data, searchTerm, fields = []) {
  const lower = searchTerm.toLowerCase();
  return data.filter(item =>
    fields.some(field => String(item[field]).toLowerCase().includes(lower))
  );
}
