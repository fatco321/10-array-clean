function filterArray(arr, shouldRemove) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!shouldRemove(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}
