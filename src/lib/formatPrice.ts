export const formatPrice = (price: number): string => {
  return `₮${price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};
