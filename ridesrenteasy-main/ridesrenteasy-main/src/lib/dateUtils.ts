export const getMinDate = () => {
  const today = new Date();
  return today.toISOString().split("T")[0];
};

export const getMaxDate = () => {
  const max = new Date();
  max.setDate(max.getDate() + 14);
  return max.toISOString().split("T")[0];
};
