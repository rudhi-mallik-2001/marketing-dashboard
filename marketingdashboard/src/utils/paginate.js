export function paginateArray(data, page, limit) {
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  return {
    paginatedData: data.slice(start, end),
    totalPages,
    totalItems,
  };
}
